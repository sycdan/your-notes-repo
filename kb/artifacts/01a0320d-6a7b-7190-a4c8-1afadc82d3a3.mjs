/**
 * Minted by `nosedive record.gate` and deliberately failing. Replace this body
 * with the check itself: return false (or throw) when what it proves does not
 * hold, and return anything else when it does.
 *
 * `ctx` carries `bridgeRoot`, `diveId`, `featId`, `gateId`,
 * `introducedById`, `repos` keyed by kb repo name, and `resolve(quid)`.
 */
export async function run(ctx) {
	console.error(`gate ${ctx.gateId} is unimplemented -- write the check in kb/artifacts/01a0320d-6a7b-7190-a4c8-1afadc82d3a3.mjs`);
	return false;
}
