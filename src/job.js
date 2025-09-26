import { fetchPendingPayouts, markPayoutFailed, markPayoutSent } from "./db/index.js";
import { sendKaspa } from "./services/transferService.js";
import { config } from "./config.js";

export async function processDailyPayouts(limit = 100) {
	const payouts = await fetchPendingPayouts(limit);
	if (!payouts.length) {
		return { processed: 0, succeeded: 0, failed: 0 };
	}

	let succeeded = 0;
	let failed = 0;

	for (const payout of payouts) {
		const { id, destinationAddress, amountKas } = payout;
		try {
			const txId = await sendKaspa({ toAddress: destinationAddress, amountKas });
			await markPayoutSent(id, txId);
			succeeded += 1;
		} catch (err) {
			failed += 1;
			await markPayoutFailed(id, err.message || String(err));
			// Continue with others
		}
	}

	return { processed: payouts.length, succeeded, failed };
}
