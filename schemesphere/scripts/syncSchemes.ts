import cron from "node-cron";
import { DataSyncService } from "../src/services/dataSyncService";

async function runOnce() {
  const service = new DataSyncService();
  const results = await service.syncAll();
  for (const result of results) {
    console.log(`${result.source}: ${result.status} (${result.schemes.length})${result.errorMessage ? ` - ${result.errorMessage}` : ""}`);
  }
}

if (process.argv.includes("--watch")) {
  cron.schedule("0 */12 * * *", () => {
    void runOnce();
  });
  console.log("Scheme sync cron started. Government sources refresh every 24h; scholarship sources every 12h through adapter cadence.");
} else {
  void runOnce();
}
