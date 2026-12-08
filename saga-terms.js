(function () {
  'use strict';
  if (!window.OTA_TERMS) return;
  var extra = {
    Saga: {
      full: 'Saga Pattern (Long-Lived Distributed Transaction)',
      short: 'Breaks a multi-service transaction into local ACID steps paired with compensating undo actions on failure.',
      analogy: 'A travel agent booking flight + hotel + car separately: if the flight sells out, the agent explicitly cancels the hotel instead of freezing all 3 companies\' databases.',
      detail: 'Unlike 2PC, a Saga never holds distributed locks across microservices or external APIs. Each step commits locally; if step N fails, the Saga runs compensating transactions N-1 down to 1 in reverse order.',
      svg: '<svg viewBox="0 0 320 82" font-family="Inter,sans-serif"><rect x="12" y="16" width="84" height="24" rx="4" fill="#ecfdf5" stroke="#059669"/><text x="54" y="32" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">T1: Hold</text><rect x="116" y="16" width="84" height="24" rx="4" fill="#ecfdf5" stroke="#059669"/><text x="158" y="32" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">T2: Pay</text><rect x="220" y="16" width="88" height="24" rx="4" fill="#fef2f2" stroke="#dc2626"/><text x="264" y="32" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">T3: FAIL!</text><path d="M220 56 H100" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/><text x="160" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b91c1c">Compensate: C2 (Refund) → C1 (Cancel)</text></svg>'
    },
    '2PC': {
      full: 'Two-Phase Commit (XA Distributed Transaction)',
      short: 'Locks all participating databases during a Prepare phase before committing—impossible across external APIs like banks or airlines.',
      analogy: 'Asking a bank, an airline, and a hotel to freeze their cash registers simultaneously while waiting for everyone to say "ready."',
      detail: '2PC causes severe latency, coordinator single-point-of-failure blocking, and simply does not exist on external REST/SOAP APIs (Stripe, Midtrans, Airline PSS). That is why modern distributed systems use Sagas.',
      svg: '<svg viewBox="0 0 320 76" font-family="Inter,sans-serif"><rect x="20" y="20" width="280" height="36" rx="6" fill="#fef2f2" stroke="#dc2626"/><text x="160" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Phase 1: LOCK ALL DBs ✗ (Blocked on 3rd-party APIs)</text></svg>'
    },
    Orchestration: {
      full: 'Saga Orchestration (Central Coordinator)',
      short: 'A dedicated state-machine engine (Temporal / AWS Step Functions / GCP Workflows) tells each service what to do next.',
      analogy: 'An orchestra conductor pointing to each musician on cue—easy to see the whole score in one place.',
      detail: 'Preferred for complex, money-moving flows (like Checkout → Payment → Ticketing) because retries, timeouts, and reverse compensations live in one visible, auditable workflow.',
      svg: '<svg viewBox="0 0 320 82" font-family="Inter,sans-serif"><rect x="96" y="10" width="128" height="26" rx="5" fill="#e0f2fe" stroke="#0284c7"/><text x="160" y="27" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">Saga Orchestrator</text><path d="M120 36 L55 56 M160 36 V56 M200 36 L265 56" stroke="#475569" stroke-width="1.6"/><rect x="18" y="56" width="76" height="20" rx="4" fill="#f1f5f9" stroke="#64748b"/><text x="56" y="70" text-anchor="middle" font-size="9" font-weight="700">Inventory</text><rect x="122" y="56" width="76" height="20" rx="4" fill="#f1f5f9" stroke="#64748b"/><text x="160" y="70" text-anchor="middle" font-size="9" font-weight="700">Payment</text><rect x="226" y="56" width="76" height="20" rx="4" fill="#f1f5f9" stroke="#64748b"/><text x="264" y="70" text-anchor="middle" font-size="9" font-weight="700">Ticket</text></svg>'
    },
    Choreography: {
      full: 'Saga Choreography (Event-Driven, No Central Brain)',
      short: 'Each service listens to Kafka/PubSub events, runs its local transaction, and emits the next event—no central coordinator.',
      analogy: 'A relay race where each runner only watches for the baton from the previous runner—great for 2–3 steps, chaotic for 10.',
      detail: 'Low coupling for simple workflows, but hard to debug or trace reverse compensations once you have 4+ steps and cyclic failure paths.',
      svg: '<svg viewBox="0 0 320 76" font-family="Inter,sans-serif"><rect x="12" y="22" width="76" height="30" rx="5" fill="#eff6ff" stroke="#3b82f6"/><text x="50" y="41" text-anchor="middle" font-size="9.5" font-weight="700">Order</text><path d="M88 37 H120" stroke="#059669" stroke-width="1.8"/><rect x="122" y="22" width="76" height="30" rx="5" fill="#ecfdf5" stroke="#059669"/><text x="160" y="41" text-anchor="middle" font-size="9.5" font-weight="700">Payment</text><path d="M198 37 H230" stroke="#059669" stroke-width="1.8"/><rect x="232" y="22" width="76" height="30" rx="5" fill="#f5f3ff" stroke="#7c3aed"/><text x="270" y="41" text-anchor="middle" font-size="9.5" font-weight="700">Notify</text></svg>'
    },
    'Compensating Action': {
      full: 'Compensating Transaction (Semantic Undo)',
      short: 'A forward business operation that semantically undoes a previously committed step (e.g., Refund Payment, Cancel PNR).',
      analogy: 'You cannot erase ink from a bank ledger—you write a new "+$100 Refund" entry to balance the account.',
      detail: 'Compensations must be idempotent and retryable until they succeed! They run in reverse order of the completed forward steps.',
      svg: '<svg viewBox="0 0 320 76" font-family="Inter,sans-serif"><rect x="18" y="20" width="118" height="34" rx="5" fill="#ecfdf5" stroke="#059669"/><text x="77" y="41" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">Charge $100 ✓</text><path d="M136 37 H180" stroke="#dc2626" stroke-width="2"/><rect x="184" y="20" width="118" height="34" rx="5" fill="#fef2f2" stroke="#dc2626"/><text x="243" y="41" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">Refund $100 ↩</text></svg>'
    },
    'Transactional Outbox': {
      full: 'Transactional Outbox Pattern',
      short: 'Writes the business row AND an outbox_events row in the SAME PostgreSQL ACID transaction to prevent dual-write loss.',
      analogy: 'Stapling a dispatch sticky-note directly onto the receipt page inside the master ledger so no assistant can ever miss it.',
      detail: 'Eliminates the dual-write bug where db.Commit() succeeds but the pod crashes before kafka.Publish(). A CDC relay (Debezium / Datastream) streams outbox rows to Kafka with at-least-once delivery.',
      svg: '<svg viewBox="0 0 320 82" font-family="Inter,sans-serif"><rect x="14" y="14" width="166" height="54" rx="6" fill="#f5f3ff" stroke="#7c3aed"/><text x="97" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">1 ACID Tx (Postgres)</text><text x="97" y="52" text-anchor="middle" font-size="9" fill="#334155">UPDATE bookings + INSERT outbox</text><path d="M180 41 H218" stroke="#059669" stroke-width="2"/><rect x="220" y="22" width="88" height="38" rx="6" fill="#ecfdf5" stroke="#059669"/><text x="264" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">CDC → Kafka</text></svg>'
    },
    CDC: {
      full: 'Change Data Capture (Debezium / GCP Datastream)',
      short: 'Tails the database Write-Ahead Log (WAL) to stream committed outbox rows into Kafka/PubSub reliably.',
      analogy: 'A security camera recording every finalized entry written into the bank ledger and forwarding copies to accounting.',
      detail: 'Because CDC reads PostgreSQL\'s WAL asynchronously, it adds zero extra polling load to the primary DB and guarantees every committed outbox event is published at least once.',
      svg: '<svg viewBox="0 0 320 76" font-family="Inter,sans-serif"><rect x="14" y="20" width="84" height="34" rx="5" fill="#f5f3ff" stroke="#7c3aed"/><text x="56" y="41" text-anchor="middle" font-size="10" font-weight="700">PG WAL</text><path d="M98 37 H132" stroke="#475569" stroke-width="1.8"/><rect x="134" y="20" width="76" height="34" rx="5" fill="#fffbeb" stroke="#d97706"/><text x="172" y="41" text-anchor="middle" font-size="10" font-weight="700">Debezium</text><path d="M210 37 H240" stroke="#059669" stroke-width="1.8"/><rect x="242" y="20" width="64" height="34" rx="5" fill="#ecfdf5" stroke="#059669"/><text x="274" y="41" text-anchor="middle" font-size="10" font-weight="700">Kafka</text></svg>'
    },
    Idempotency: {
      full: 'Idempotency Key (Safe Retries)',
      short: 'Client-generated UUID ensuring retrying a POST /bookings or webhook never executes a charge or ticket twice.',
      analogy: 'Writing a unique check number on a payment slip—if the clerk receives a photocopy of Check #402, they recognize it was already cashed.',
      detail: 'Store idempotency_key with a UNIQUE constraint in PostgreSQL. On duplicate arrival, return the saved result instead of running side effects again.',
      svg: '<svg viewBox="0 0 320 76" font-family="Inter,sans-serif"><rect x="16" y="18" width="124" height="40" rx="5" fill="#eff6ff" stroke="#2563eb"/><text x="78" y="36" text-anchor="middle" font-size="9.5" font-weight="700">Retry #1 &amp; #2</text><text x="78" y="50" text-anchor="middle" font-size="9" fill="#475569">Key: uuid-991</text><path d="M140 38 H182" stroke="#059669" stroke-width="2"/><rect x="184" y="18" width="120" height="40" rx="5" fill="#ecfdf5" stroke="#059669"/><text x="244" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">1 Charge Only ✓</text></svg>'
    },
    'Paid-but-Unissued': {
      full: 'Paid-but-Unissued (Ambiguous Fulfillment Timeout)',
      short: 'Payment succeeded, but downstream fulfillment (e.g., Airline IssueTicket) timed out—never blindly refund before Read-After-Write!',
      analogy: 'You tapped your card at a vending machine and the screen froze—check the dispenser tray first before demanding a refund!',
      detail: 'Step 1: Call GetOrder/GetPNR (Read-After-Write) to check if it actually succeeded. Step 2: Retry within TTL. Step 3: Only if truly unrecoverable, alert Ops or execute an idempotent Auto-Refund.',
      svg: '<svg viewBox="0 0 320 76" font-family="Inter,sans-serif"><rect x="14" y="20" width="90" height="34" rx="5" fill="#fffbeb" stroke="#d97706"/><text x="59" y="41" text-anchor="middle" font-size="9.5" font-weight="700">1. GetPNR()</text><path d="M104 37 H126" stroke="#475569" stroke-width="1.6"/><rect x="128" y="20" width="82" height="34" rx="5" fill="#eff6ff" stroke="#2563eb"/><text x="169" y="41" text-anchor="middle" font-size="9.5" font-weight="700">2. Retry</text><path d="M210 37 H232" stroke="#dc2626" stroke-width="1.6"/><rect x="234" y="20" width="74" height="34" rx="5" fill="#fef2f2" stroke="#dc2626"/><text x="271" y="41" text-anchor="middle" font-size="9.5" font-weight="700">3. Refund</text></svg>'
    }
  };
  Object.keys(extra).forEach(function (k) { window.OTA_TERMS[k] = extra[k]; });
})();
