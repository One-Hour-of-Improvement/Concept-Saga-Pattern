# Distributed Transactions: Saga Pattern, Outbox & Idempotency

A visual-first, 1-hour learning pack on keeping money and inventory consistent across microservices and external APIs without 2-Phase Commit (`2PC`).

## Interactive Labs (Open Directly in Browser — 100% Offline)
- **`index.html`** — Hub, Orchestration vs. Choreography trade-offs, and Wedding Planner analogy.
- **`saga-simulator.html` (Lab 1)** — Interactive 4-step Saga Execution & Compensation Simulator (Happy Path, Payment Failure, Paid-but-Unissued Refund, and Ambiguous Timeout recovered via Read-After-Write `GetPNR()`).
- **`outbox-and-idempotency.html` (Lab 2)** — Transactional Outbox + CDC (Debezium / Datastream) architecture diagram + SQL `Idempotency-Key` & atomic state-transition guards.
