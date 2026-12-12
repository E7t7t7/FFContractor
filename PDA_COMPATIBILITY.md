# TornPDA compatibility

The implementation and regression wrapper follow the current published TornPDA sources:

- https://github.com/Manuito83/torn-pda/blob/master/lib/models/userscript_model.dart (per-script storage binding, quote normalization and once-per-document injection)
- https://github.com/Manuito83/torn-pda/blob/master/userscripts/TornPDA_Ready.js (native readiness)
- https://github.com/Manuito83/torn-pda/blob/master/userscripts/TornPDA_API.js (native HTTP signatures)
- https://github.com/Manuito83/torn-pda/blob/master/lib/utils/webview/webview_handlers.dart (native handlers)

The readiness source can remain pending when the bridge exists before handlers respond ready. FFContractor checks the same readiness handler with a bounded wait and dispatches the documented HTTP handler once. It does not repeat a timed-out mutation through another transport. Storage waits are bounded and local writes mirrored for navigation continuity.

The compact top-right entry does not depend on credentials/network startup. Its Startup info button exposes version/stage/bridge presence, never API keys. If no entry exists after reloading, confirm the script is enabled for Torn and the active native script mode permits it. JavaScript cannot enable a script TornPDA never injects.

Current local tests cover early injection, native wrapper normalization, deep scrolling, deleted-node recovery and two complete generated mobile cycles. A real iPhone cannot be accessed from this Windows workspace; device behavior is explicitly unverified.
