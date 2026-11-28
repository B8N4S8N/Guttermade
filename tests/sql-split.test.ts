import { describe, expect, it } from "vitest";
import { splitSql } from "../src/modules/db/split-sql";

describe("splitSql", () => {
  it("keeps semicolons inside dollar quotes and strings", () => {
    const script = `
      CREATE FUNCTION app.example()
      RETURNS void
      LANGUAGE plpgsql
      AS $$
      BEGIN
        PERFORM 1;
      END;
      $$;
      INSERT INTO notes (body) VALUES ('a; b');
    `;
    const statements = splitSql(script);
    expect(statements).toHaveLength(2);
    expect(statements[0]).toContain("PERFORM 1;");
    expect(statements[1]).toContain("'a; b'");
  });
});
