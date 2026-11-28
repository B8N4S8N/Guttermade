import type { Sql } from "../db/sql";

export type SeededMarket = {
  name: string;
  slug: string;
  status: string;
  countryCode: string;
  stateCode: string | null;
  stateName: string | null;
  places: Array<{
    city: string;
    county: string;
    postalCode: string | null;
    bookable: boolean;
  }>;
};

export async function listSeededMarkets(sql: Sql): Promise<SeededMarket[]> {
  const markets = await sql.query<{
    id: string;
    name: string;
    slug: string;
    status: string;
    country_code: string;
    state_code: string | null;
    state_name: string | null;
  }>(`
    SELECT market.id,
           market.name,
           market.slug,
           market.status,
           market.country_code,
           market.state_code,
           state.name AS state_name
    FROM markets AS market
    LEFT JOIN states AS state
      ON state.country_code = market.country_code
     AND state.code = market.state_code
    ORDER BY market.name
  `);

  const places = await sql.query<{
    state_code: string;
    city: string;
    county: string;
    postal_code: string | null;
    bookable: boolean;
  }>(`
    SELECT county.state_code,
           city.name AS city,
           county.name AS county,
           postal.code AS postal_code,
           EXISTS (
             SELECT 1
             FROM market_coverages AS coverage
             WHERE coverage.postal_code_id = postal.id
               AND coverage.accepts_bookings
           ) AS bookable
    FROM cities AS city
    JOIN counties AS county ON county.id = city.county_id
    LEFT JOIN postal_codes AS postal ON postal.city_id = city.id
    ORDER BY city.name
  `);

  return markets.rows.map((market) => ({
    name: market.name,
    slug: market.slug,
    status: market.status,
    countryCode: market.country_code,
    stateCode: market.state_code,
    stateName: market.state_name,
    places: places.rows
      .filter((place) => place.state_code === market.state_code)
      .map((place) => ({
        city: place.city,
        county: place.county,
        postalCode: place.postal_code,
        bookable: place.bookable,
      })),
  }));
}
