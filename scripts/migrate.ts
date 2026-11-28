import { closeDatabase, getExecutor } from "../src/modules/db/client";

async function main(): Promise<void> {
  await getExecutor();
  console.log("Migrations are up to date.");
  await closeDatabase();
}

main().catch(async (error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  await closeDatabase().catch(() => undefined);
  process.exit(1);
});
