import type { Sql } from "../db/sql";
import { pointInPolygon, polygonCentroid, type GeoJsonPolygon } from "../geo/polygon";

export type PostalAddress = {
  line1: string;
  city: string;
  stateCode: string;
  postalCode: string;
};

export type NormalizedAddress = PostalAddress & {
  countryCode: "US";
};

export type BookableAddress = {
  outcome: "bookable";
  address: NormalizedAddress;
  marketId: string;
  marketName: string;
  marketStatus: string;
  latitude: number;
  longitude: number;
  boundary: GeoJsonPolygon | null;
};

export type AddressAssessment =
  | BookableAddress
  | {
      outcome: "out_of_market";
      address: NormalizedAddress;
      message: string;
    }
  | {
      outcome: "invalid";
      message: string;
    };

const LINE_PATTERN = /^(?=.*[A-Za-z])(?=.*\d).{4,120}$/;
const CITY_PATTERN = /^[A-Za-z][A-Za-z .'-]{1,79}$/;

export function normalizeAddress(input: PostalAddress): AddressAssessment | { address: NormalizedAddress } {
  const line1 = input.line1.trim().replace(/\s+/g, " ");
  const city = input.city.trim().replace(/\s+/g, " ");
  const stateCode = input.stateCode.trim().toUpperCase();
  const digits = input.postalCode.replace(/\D/g, "");
  const postalCode = digits.length >= 5 ? digits.slice(0, 5) : digits;

  if (!LINE_PATTERN.test(line1)) {
    return { outcome: "invalid", message: "Enter a street address with a number." };
  }
  if (!CITY_PATTERN.test(city)) {
    return { outcome: "invalid", message: "Enter a city name." };
  }
  if (!/^[A-Z]{2}$/.test(stateCode)) {
    return { outcome: "invalid", message: "Enter a two-letter state code." };
  }
  if (!/^[0-9]{5}$/.test(postalCode)) {
    return { outcome: "invalid", message: "Enter a five-digit ZIP code." };
  }

  return {
    address: { line1, city, stateCode, postalCode, countryCode: "US" },
  };
}

type PlaceRow = {
  market_id: string | null;
  market_name: string | null;
  market_status: string | null;
  city_name: string;
  state_code: string;
  bookable: boolean;
  geojson: GeoJsonPolygon | null;
  state_exists: boolean;
};

export async function assessAddress(
  sql: Sql,
  input: PostalAddress,
  pin?: { latitude: number; longitude: number } | null,
): Promise<AddressAssessment> {
  const normalized = normalizeAddress(input);
  if ("outcome" in normalized) {
    return normalized;
  }
  const address = normalized.address;

  const state = await sql.query<{ exists: boolean }>(
    `SELECT EXISTS (
       SELECT 1 FROM states WHERE country_code = 'US' AND code = $1
     ) AS exists`,
    [address.stateCode],
  );
  if (!state.rows[0]?.exists) {
    return { outcome: "invalid", message: "That state is not recorded." };
  }

  const place = await sql.query<PlaceRow>(
    `SELECT market.id AS market_id,
            market.name AS market_name,
            market.status AS market_status,
            city.name AS city_name,
            county.state_code,
            EXISTS (
              SELECT 1
              FROM market_coverages AS coverage
              WHERE coverage.postal_code_id = postal.id
                AND coverage.accepts_bookings
            ) AS bookable,
            boundary.geojson,
            true AS state_exists
     FROM postal_codes AS postal
     JOIN cities AS city ON city.id = postal.city_id
     JOIN counties AS county ON county.id = city.county_id
     LEFT JOIN geographic_boundaries AS boundary
       ON boundary.city_id = city.id AND boundary.kind = 'city'
     LEFT JOIN market_coverages AS coverage ON coverage.postal_code_id = postal.id
     LEFT JOIN markets AS market ON market.id = coverage.market_id
     WHERE postal.country_code = 'US'
       AND postal.code = $1
     ORDER BY coverage.accepts_bookings DESC NULLS LAST
     LIMIT 1`,
    [address.postalCode],
  );

  const row = place.rows[0];
  if (!row) {
    return {
      outcome: "out_of_market",
      address,
      message:
        "That address is not in a place this database can book. You can join the waitlist. No job will be created.",
    };
  }
  if (row.city_name.toLowerCase() !== address.city.toLowerCase() || row.state_code !== address.stateCode) {
    return {
      outcome: "invalid",
      message: `ZIP ${address.postalCode} is recorded for ${row.city_name}, ${row.state_code}.`,
    };
  }
  if (!row.bookable || !row.market_id || !row.market_name || !row.market_status) {
    return {
      outcome: "out_of_market",
      address,
      message:
        "That place is recorded, and it is not accepting bookings. You can join the waitlist. No job will be created.",
    };
  }

  const boundary = row.geojson;
  if (!boundary) {
    return {
      outcome: "invalid",
      message: "That place has no recorded polygon, so it cannot be geocoded.",
    };
  }
  const centroid = polygonCentroid(boundary);
  const latitude = pin?.latitude ?? centroid.latitude;
  const longitude = pin?.longitude ?? centroid.longitude;
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return { outcome: "invalid", message: "The map pin needs a latitude and longitude." };
  }
  if (!pointInPolygon({ latitude, longitude }, boundary)) {
    return {
      outcome: "invalid",
      message: "Move the pin inside the recorded city area.",
    };
  }

  return {
    outcome: "bookable",
    address,
    marketId: row.market_id,
    marketName: row.market_name,
    marketStatus: row.market_status,
    latitude,
    longitude,
    boundary,
  };
}
