import axios from "axios";
import { config } from "../config.js";

/*
  Sends KAS using a JSON-RPC compatible endpoint defined by KASPA_RPC_URL.
  Expected server behavior (example):
  - Method: sendtoaddress
  - Params: [toAddress: string, amountKas: number, privateKey: string]
  - Result: { txid: string }
*/
export async function sendKaspa({ toAddress, amountKas }) {
	if (!config.kaspa.privateKey || !config.kaspa.sourceAddress) {
		throw new Error("Kaspa source credentials are not configured");
	}

	if (!toAddress?.startsWith("kaspa:")) {
		throw new Error("Invalid destination address");
	}
	if (!(amountKas > 0) || amountKas < config.minAmountKas) {
		throw new Error(`Amount must be >= ${config.minAmountKas} KAS`);
	}

	if (config.dryRun) {
		const fakeTxId = `dryrun_${Date.now()}`;
		return fakeTxId;
	}

	const payload = {
		jsonrpc: "2.0",
		id: Date.now(),
		method: "sendtoaddress",
		params: [toAddress, amountKas, config.kaspa.privateKey]
	};

	try {
		const response = await axios.post(config.kaspa.rpcUrl, payload, {
			headers: { "Content-Type": "application/json" },
			timeout: 30000
		});

		if (response.data?.error) {
			throw new Error(response.data.error?.message || "RPC error");
		}

		const result = response.data?.result;
		const txId = typeof result === "string" ? result : result?.txid;
		if (!txId) {
			throw new Error("RPC did not return a txid");
		}
		return txId;
	} catch (err) {
		throw err;
	}
}
