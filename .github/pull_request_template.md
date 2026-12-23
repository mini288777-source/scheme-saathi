## Summary
-

## Checklist
- [ ] No API keys, tokens, passwords, or personal emails included
- [ ] Did not edit `site-a/runtime/` or `site-b/runtime/`
- [ ] `node --test "site-b/tests/*.test.mjs"` and `node --test "site-a/tests/*.test.mjs"` pass
- [ ] `build_network.mjs --check` passes for both sites (if `.hocon` or manifest changed)
