import mysql from "mysql2/promise";
import { config } from "../config.js";

let pool;

export async function getMysqlPool() {
	if (!pool) {
		pool = mysql.createPool({
			host: config.mysql.host,
			port: config.mysql.port,
			user: config.mysql.user,
			password: config.mysql.password,
			database: config.mysql.database,
			waitForConnections: true,
			connectionLimit: 10
		});
	}
	return pool;
}

// Expected schema example:
// CREATE TABLE payouts (
//   id BIGINT PRIMARY KEY AUTO_INCREMENT,
//   destination_address VARCHAR(128) NOT NULL,
//   amount_kas DECIMAL(18,8) NOT NULL,
//   status ENUM('pending','sent','failed') DEFAULT 'pending',
//   created_at DATETIME DEFAULT CURRENT_TIMESTAMP
// );
export async function fetchPendingPayoutsFromMySQL(limit = 100) {
	const pool = await getMysqlPool();
	const [rows] = await pool.query(
		"SELECT id, destination_address, amount_kas FROM payouts WHERE status = 'pending' ORDER BY id ASC LIMIT ?",
		[limit]
	);
	return rows.map((r) => ({
		id: r.id,
		destinationAddress: r.destination_address,
		amountKas: Number(r.amount_kas)
	}));
}

export async function markPayoutSentMySQL(id, txId) {
	const pool = await getMysqlPool();
	await pool.query("UPDATE payouts SET status='sent', tx_id=? WHERE id=?", [txId, id]);
}

export async function markPayoutFailedMySQL(id, reason) {
	const pool = await getMysqlPool();
	await pool.query("UPDATE payouts SET status='failed', fail_reason=? WHERE id=?", [reason?.toString().slice(0, 255) || "error", id]);
}
