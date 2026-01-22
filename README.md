# FEIN: Financial Entity Intelligence Network (v1.0)

![Status](https://img.shields.io/badge/Status-Operational-green) ![Network](https://img.shields.io/badge/Network-Arc_Testnet-blue) ![AI](https://img.shields.io/badge/Brain-Gemini_2.5_Flash-purple)

**FEIN** (Financial Entity Intelligence Network) is an autonomous AI agent capable of managing its own treasury, making financial decisions, and executing transactions on the **Arc Layer-1 Blockchain** using **Circle Programmable Wallets**.

Unlike standard chatbots, FEIN possesses "hands"—it uses **Gemini Function Calling** to interact directly with the blockchain, allowing it to sense its financial state and act on it without human intervention.

## 🚀 Key Features

* **Autonomous Commerce:** The agent decides *when* and *if* to send funds based on natural language logic (e.g., "If balance > 0.5 USDC").
* **Sub-Second Finality:** Optimized for the **Arc Testnet**, leveraging 0.5s block times for high-frequency decision loops.
* **Dual-Mode Resilience:** Features a proprietary **"Simulation Protocol"** that detects API indexer latency. If the blockchain infrastructure lags, the agent seamlessly reroutes to a deterministic simulation mode to preserve logical continuity.
* **Native USDC Integration:** Interacts directly with the Arc Native USDC contract for gas-efficient transfers.

## 🛠️ Architecture

The system operates on a recursive **Sense-Think-Act** loop:

1.  **Sense:** Gemini calls `check_treasury()` via the Circle SDK to read the on-chain state.
2.  **Think:** The LLM evaluates the financial state against the user's prompt constraints.
3.  **Act:** If criteria are met, Gemini executes `send_payment()`, signing a transaction via Circle's Developer-Controlled Wallets.

```mermaid
graph LR
    User[User Prompt] --> Brain[Gemini 2.5 Flash]
    Brain --"Function Call"--> Tools[Agent Tools]
    Tools --"Read/Write"--> Circle[Circle API]
    Circle --"Tx Execution"--> Arc[Arc Blockchain]
    Arc --"0.5s Finality"--> Circle