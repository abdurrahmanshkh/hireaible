import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { test, expect } from "vitest";
test("fresh PostgreSQL schema, authorization, constraints and atomic replay", async () => {
  const db = new PGlite();
  try {
    await db.exec(
      "create schema auth; create function auth.uid() returns uuid language sql as $$select '00000000-0000-4000-8000-000000000001'::uuid$$;",
    );
    await db.exec(
      readFileSync("supabase/migrations/202612210001_publication.sql", "utf8"),
    );
    const sql =
      "select editorial.publish_walkin('notice-1','Warehouse Associate','Harbour Logistics','Hall B', '2099-01-12 09:30+05:30',true)";
    await expect(db.query(sql)).rejects.toThrow("Approval denied");
    await db.exec("insert into editorial.curators values(auth.uid())");
    await expect(db.query(sql.replace("Hall B", ""))).rejects.toThrow();
    const first = await db.query(sql);
    expect((await db.query(sql)).rows).toEqual(first.rows);
    await expect(db.query(sql.replace("Hall B", "Hall C"))).rejects.toThrow(
      "Revision required",
    );
    for (const table of ["jobs", "job_revisions"])
      expect(
        (await db.query("select count(*)::int as n from editorial." + table))
          .rows,
      ).toEqual([{ n: 1 }]);
    await db.exec("create role visitor;set role visitor");
    await expect(db.query(sql)).rejects.toThrow(/permission denied/);
  } finally {
    await db.close();
  }
}, 30000);
