import { fetchPendingPayoutsFromMySQL, markPayoutSentMySQL, markPayoutFailedMySQL } from "./mysql.js";

export async function fetchPendingPayouts(limit) {
	return fetchPendingPayoutsFromMySQL(limit);
}

export async function markPayoutSent(id, txId) {
	return markPayoutSentMySQL(id, txId);
}

export async function markPayoutFailed(id, reason) {
	return markPayoutFailedMySQL(id, reason);
}
