# HerdSure Oracle Pay

Parametric livestock insurance that releases XLM SAC payouts when verified health and IoT signals prove a covered event.

Former project name: Livestock Health Insurance with IoT Monitoring

## Problem

Small livestock farmers often lose income when disease or extreme weather hits, but traditional claim review is slow and paper-heavy. HerdSure Oracle Pay converts health incidents into auditable Stellar escrow records and payout events.

## How It Works

1. A user connects a Freighter wallet on Stellar testnet.
2. The app opens a policy in a Soroban Rust contract.
3. Funds move into the contract using the Stellar XLM SAC token interface.
4. A verifier records the project-specific score and status.
5. The contract releases payment to the approved recipient and leaves an auditable event trail.

## How It Uses Stellar

- Stellar testnet for fast, low-cost payment settlement.
- Freighter wallet for user-controlled signing.
- Soroban Rust smart contract for parametric insurance escrow.
- XLM SAC for live testnet escrow transfers.
- Soroban RPC for simulation, submission, and finality.
- Express API exposes an x402-style payment quote route.
- Reflector Oracle is documented as the future weather and price feed path; the prototype uses verifier-scored health data in Soroban state.

## Track

Track 5 Social Impact

## Tech Stack

- Framework: Next.js 15 + React 19 + TypeScript
- Backend: Express + TypeScript
- Database: Prisma + SQLite
- Smart contract: Rust + Soroban SDK
- Stellar SDK: @stellar/stellar-sdk
- Wallet: Freighter
- Network: Stellar testnet

## Rust Contract API

- `open_policy(id, owner, target)`
- `fund_policy(id, from, amount)`
- `verify_claim(id, score, status)`
- `release_payout(id, to, amount)`
- `get_record(id)`
- `total_locked()`

## Setup & Run

```bash
git clone https://github.com/iwanqnalangtalagabatakonagcode/herdsure-oracle-pay.git
cd herdsure-oracle-pay
npm install
npm run db:generate
npm --workspace backend run db:migrate
npm run db:seed
npm run dev
```

Frontend: http://localhost:3000
Backend: http://localhost:4000

## Contract

```bash
cd contract
cargo test
stellar contract build
```

Deploy after building:

```bash
stellar contract deploy --wasm target/wasm32v1-none/release/herdsure_oracle_pay_contract.wasm --source alice --network testnet -- --admin alice --asset CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC --project_name "HerdSure Oracle Pay"
```

## Network Details

- Network: Stellar testnet
- RPC URL: https://soroban-testnet.stellar.org
- Horizon URL: https://horizon-testnet.stellar.org
- XLM SAC: CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC
- USDC SAC: CBIELTK6YBZJU5UP2WWQEUCYKLPU6AUNZ2BQ4WWFEIE3USCIHMXQDAMA
- Contract ID: CDEHXVPPGGFO2M2H62W3ZBKJUXSMN6Y2P7U6JPDVO6F7JM4SFBVFJNIE

## Docs

- docs/Submission_Guideliness.md
- docs/stellar-fullstack-cheatsheet.md
- docs/dev_setup.md
- docs/contract.md
- docs/api.md

## Originality

This is original StellarX Philippines hackathon work. It uses open-source Stellar SDKs, Soroban Rust SDK, AI-assisted development, and disclosed ecosystem integration paths. It is not a barely modified template.

## Team

- iwanqnalangtalagabatakonagcode - @iwanqnalangtalagabatakonagcode

## License

MIT
