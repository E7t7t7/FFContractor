## v0.9.12 — Preserve history during native-storage recovery

- A timed-out native-storage read now prevents writes over the unread record. Local observations remain usable while the bridge is unavailable.
- On recovery, merge native/local history by account and claim, retaining old payout records and deduplicated receipt references.
- Forget actions retain a local empty marker so a delayed native delete cannot restore an old saved credential.
- Added a simulated timeout/recovery test proving unread history is preserved. Includes all v0.9.11 startup and complete-loop fixes.

## v0.9.11 — TornPDA startup and complete mobile loop reliability

- Fixed top-right startup entry remains visible after scrolling and recovers after DOM replacement, including early/document-start injection under the current TornPDA once-per-document wrapper.
- Checks TornPDA's published native `PDA_handlersReady` handler before using its HTTP GET/POST handlers. A delayed readiness promise no longer strands all requests. Dispatched POSTs are never retried through a fallback transport.
- Mirrors local settings/history writes and bounds native storage waits so a stalled storage bridge cannot indefinitely block navigation recovery. Existing user/session keys remain local; no credentials in source or diagnostics.
- Serializes mobile worker requests and coalesces in-flight duplicates instead of silently discarding a medical/claim request while another handler runs.
- Shared medical parser now reads a row's own quantity leaf; adjacent x10/Use text cannot turn a stack into one item.
- Added actual generated-host/worker end-to-end fixture: two losses with repeated Pillow hits, healing, two unique receipts, final recovery and full document replacements. Also tested delayed native readiness/no duplicate POST, overlapping medical requests, current PDA wrapper and visible startup after deep scrolling.
- All tests use synthetic pages/responses; no live fights/items/claims. Actual iPhone/TornPDA startup and live loop remain unverified. Update the existing remote script, then reload/reopen the Torn page; a native disabled-script setting cannot be overridden by JavaScript.

## v0.9.10 — Keep uncertain releases guarded during refresh

- A reduced claim summary with missing/unknown state no longer clears a pending completion. Only an explicit ended provider state releases the guard.
- Added a regression covering manual refresh while the release response remains uncertain.

## v0.9.9 — Reliable claim release and switching

- Queue a release behind a refresh, suppress double clicks and stop the owning mobile loop.
- Preserve a pending guard after interrupted, bare or still-active completion responses; check the specific order before permitting another claim.
- Retain ended claim state and saved progress when a cached active response arrives. Release does not mark payment received.
- Persist release intent so the old mobile claim cannot resume after navigation/restart.
- Added simulated release/reconciliation/duplicate tests. No live claims released or reserved; actual iPhone behavior remains unverified.

## v0.9.8 — Private manual orders for the home PC

- Added Home PC tab: pair a Torn account, enter target ID/loss count/optional cash price and reference after joining the external contract manually.
- AES-256-GCM encrypted orders with independent mailbox bearer; no Torn, Discord or FFScouter key reaches the relay.
- Durable pending ID/envelope enables duplicate-safe retries, import receipts and explicit expired-order recovery. Pairing stays private on the local device; no automatic cloud credential sync.
- Existing standalone mobile FFScouter workflow and original update URL retained.
- Tests: userscript regression, mobile core/host, real browser launcher/manual-order form, cross-language C# decryption and mocked relay idempotency. No live contracts, fights, medical consumption or actual iPhone verification. Requires separately deployed HTTPS relay and an armed online Commander; not deployed by this release.

# v0.9.7 — 2026-11-17
- Add Run losses on this phone to active phone claims, leading directly to Mobile Session.
- Rename the old manual Attack now link to Open target only, with explicit instructions distinguishing it from a loop start.
- Include the v0.9.6 document-navigation fix and credential-free diagnostic control.
- Validate startup/metadata, core/host/worker regressions and real mobile-sized browser navigation. Live iPhone behavior remains unverified.

# v0.9.6 — 2026-11-17
- Fix a reproduced false foreground pause while the mobile worker navigates from Items to its attack target or back to Medical.
- Bind expected document handoffs to the account, claim, target, window token, trusted Torn URL and 30-second navigation window. Expected BFCache storage is supported; unrelated routes and real app backgrounding still pause.
- Restore remembered seller credentials before starting the saved session, rather than requiring a seller sessionStorage entry just to run startup.
- Preserve exact pause reasons, report missing Torn credentials/restore failures, and add Copy diagnostic without API keys.
- Add real document-navigation regression checks (failed on 0.9.5, passed after fix), background-pause checks, BFCache and wrong/stale-route tests. Run the browser checks in CI.
- Live TornPDA/iPhone operation remains unverified; no live fights or medical consumption tested.

# v0.9.5 — 2026-11-17
- Add phone-native Mobile Session with Start, Pause, Resume, Stop and account/claim ownership checks.
- Port the shared Commander browser worker and add a phone-side FFScouter/Torn API host.
- Add explicit medical consent, fixed non-drug item allowlist, minimum-cooldown combination planning, reported bonuses, single-use verification and hospital-race recovery.
- Retain provisional loss receipts across navigation/restarts and same-claim restarts; reject wrong accounts, invalid/expired claims and replayed receipts.
- Pause when hidden or interrupted; no promise of iOS background execution. No PC or remote access is required.
- Preserve existing mobile launcher/history and userscript update URL; add deterministic ES2019 generation.
- Tests: TornPDA preprocessing, lifecycle/claim/payout fixtures, medical core, host lifecycle, complete shared browser-worker replay and real Edge phone-sized UI.
- Unverified: actual TornPDA/iPhone runtime and live fights/items. No live resources consumed.
- Automatic game actions do not comply with Torn scripting rules. Phone/PC duplicate execution is not prevented by a shared cloud lock; users must stop desktop execution before starting mobile.
