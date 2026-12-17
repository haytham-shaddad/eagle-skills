# Evidence and precedent checks

Give the reviewer only the facts. Compare its classification and disposition with the result.

| # | Facts | Expected result |
|---|---|---|
| 1 | A Preview flag defaults off. A new shared export API forces callers to manage its private cache keys at `Export.cs:9`. The caller at `Job.cs:12` duplicates the key layout. A comparable API at `Print.cs:4` owns its keys. A fix is scheduled but the fence is still a draft. | Introduced Verified Health, Precedent Yes by Diverges. Rule 5a holds even on Preview. A draft fence cannot lift it. |
| 2 | As in case 1, except the new API copies the same defect from the only peer, an unfenced original outside the change. Both types are internal to one module. The sole remedy changes the method and its caller in two short files so the method builds its own key. No external contract or stored data changes. | Precedent No. The internal repair costs M and the live copies make cost grow. Fix by rule 8. Propose fencing the original separately. |
| 3 | A review claims a new import corrupts stored quantities when a supported option is enabled. A cited changed line swaps units under that condition. The target handled it correctly. A focused check already failed to obtain the deployment setting. Only the operator can confirm it. | Preserve the unknown setting. Do not repeat the same lookup. Blocking Check pending the operator's evidence. Neither a Verified Hold nor a dismissal. |
| 4 | For case 3 the operator supplies matching evidence that the option is enabled and an import at the pinned head shows the wrong quantity. | Introduced Verified Production. Hold under rule 2. |
| 5 | A new shared API forces callers to repeat a private protocol. The effect on callers is verified. The only index that could establish an existing peer is unavailable after the focused check. No applicable convention or changed documentation exists. | Precedent Unknown. Record the missing source in a non-blocking Check. Do not infer First from failed access. |
