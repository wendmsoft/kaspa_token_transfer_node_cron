import cron from "node-cron";
import express from "express";
import { processDailyPayouts } from "./job.js";
import { config } from "./config.js";

const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
	return res.json({ status: "ok", dryRun: config.dryRun, schedule: config.cronSchedule });
});

app.post("/run-now", async (req, res) => {
	try {
		const result = await processDailyPayouts(100);
		return res.json({ ok: true, result });
	} catch (err) {
		return res.status(500).json({ ok: false, error: String(err) });
	}
});

app.listen(config.port, () => {
	console.log(`HTTP server listening on port ${config.port}`);
});

async function runOnce() {
	try {
		await processDailyPayouts(100);
	} catch (err) {
		console.error("Job crashed", err);
	}
}

// Run at startup (optional)
runOnce();

// Schedule for every day at 5:00 AM
cron.schedule(config.cronSchedule, () => {
	console.log("Cron triggered: running daily payout job");
	runOnce();
});

console.log(`Cron scheduled with "${config.cronSchedule}". DRY_RUN=${config.dryRun}`);
