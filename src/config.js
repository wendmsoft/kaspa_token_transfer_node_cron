import "dotenv/config.js";

export const config = {
	cronSchedule: process.env.CRON_SCHEDULE || "0 5 * * *",
	minAmountKas: parseFloat(process.env.MIN_AMOUNT_KAS || "0.0001"),
	dryRun: (process.env.DRY_RUN || "true").toLowerCase() === "true",
	port: parseInt(process.env.PORT || "3000", 10),

	mysql: {
		host: process.env.MYSQL_HOST || "localhost",
		port: parseInt(process.env.MYSQL_PORT || "3306", 10),
		user: process.env.MYSQL_USER || "root",
		password: process.env.MYSQL_PASSWORD || "",
		database: process.env.MYSQL_DATABASE || "abimakasp"
	},

	kaspa: {
		privateKey: process.env.KASPA_SOURCE_PRIVATE_KEY || "",
		sourceAddress: process.env.KASPA_SOURCE_ADDRESS || "",
		rpcUrl: process.env.KASPA_RPC_URL || "http://localhost:16110"
	}
};
