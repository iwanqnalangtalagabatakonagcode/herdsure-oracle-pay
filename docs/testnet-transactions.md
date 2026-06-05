# Testnet Transaction Verification

Test date: 2026-06-05

## Summary

HerdSure Oracle Pay was deployed and tested on Stellar testnet with the local Stellar CLI identity `alice`.

## Deployment

- Contract ID: `CDEHXVPPGGFO2M2H62W3ZBKJUXSMN6Y2P7U6JPDVO6F7JM4SFBVFJNIE`
- Deploy transaction: https://stellar.expert/explorer/testnet/tx/d3324e250ecfc948d66733b1cc9507d7d6b5e60f438d1a442d49f9d70779baff
- Lab contract page: https://lab.stellar.org/r/testnet/contract/CDEHXVPPGGFO2M2H62W3ZBKJUXSMN6Y2P7U6JPDVO6F7JM4SFBVFJNIE

## Transaction Flow Tested

Record ID: `tx-herdsure-001`

1. `open_policy` opened the record.
   Transaction: https://stellar.expert/explorer/testnet/tx/9c24e2def461f93d87666658acf6ad748679948d355798796d4fc352161bad75
2. `fund_policy` funded escrow with `500000` XLM SAC units.
   Transaction: https://stellar.expert/explorer/testnet/tx/9c1b67d42187fe43f22dbbdd5b7bbad62c340dc78a82a36472843cf027285ce4
3. `verify_claim` recorded score `91` and status `claim_verified`.
   Transaction: https://stellar.expert/explorer/testnet/tx/ea725b809d4b14d8c6ef3a800df66c215a826a1be473c6390a383ca2727d7e0a
4. `release_payout` released `250000` XLM SAC units.
   Transaction: https://stellar.expert/explorer/testnet/tx/79646547a5f81611bd4931d75189e9213095a813a1c49718fdd5bf7c371b693a
5. `total_locked` returned `250000`.
6. `get_record` returned `funded=500000`, `released=250000`, and `status=released`.

## Result

Passed. The contract accepted signed writes, moved testnet XLM SAC through the token interface, emitted events, and returned the expected final state.
