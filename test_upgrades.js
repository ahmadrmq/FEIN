const { runFeinAgent, processGatewayIntent } = require('./agent');

// Mock Emitter
const emit = (type, data) => console.log(`[${type}]`, data);

async function test() {
    console.log("=== TEST 1: Compliance Guardrail (Sanctioned Address) ===");
    // Should fail immediately
    await runFeinAgent("send 0.1 USDC to 0xSANCTIONED_ADDRESS_MOCK", emit);

    console.log("\n=== TEST 2: Gateway Agent (Valid) ===");
    const res1 = await processGatewayIntent("PayrollAgent", {
        action: "transfer",
        recipient: "0xD4c0B787aA2ff9Eb751Bb515c877EbBF2Daddaae",
        amount: "100"
    });
    console.log("Gateway Result:", res1);

    console.log("\n=== TEST 3: Gateway Agent (Compliance Block) ===");
    const res2 = await processGatewayIntent("PayrollAgent", {
        action: "transfer",
        recipient: "0xSANCTIONED_ADDRESS_MOCK",
        amount: "100"
    });
    console.log("Gateway Result:", res2);

    console.log("\n=== TEST 4: Gateway Agent (Unauthorized) ===");
    const res3 = await processGatewayIntent("EvilBot", { action: "transfer" });
    console.log("Gateway Result:", res3);
}

test();
