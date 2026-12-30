# ZK17 builder guide

When stuck, uncertain, or recovering from context loss, reread the canonical PRD (or the governing mission or specification if no PRD exists), confirm the intended outcome and acceptance criteria, then continue within the approved scope.

## What this is

Give visitors separate paths to season coverage, recruiting film and a public athlete résumé.

## Read first

[README.md](README.md) · [STATE.md](STATE.md) · [MISSION.md](MISSION.md) · [MEMORY.md](MEMORY.md)

[PRODUCT.md](PRODUCT.md) · [SIGNING_DAY_RELEASE.md](docs/SIGNING_DAY_RELEASE.md) · [DESIGN.md](DESIGN.md)

## Product rules

Verify publication rights and factual claims before release. Check each route in the static export and keep private records out of source.

## Verify

From the repository root, follow the [setup instructions](README.md), then run `npm run typecheck && npm run lint && npm test && npm run build`. Use disposable fixtures and report any missing prerequisites.

## Safety

- Production deploys need the owner's go-ahead.
- Tests never touch production or retained data.
- No secrets, credentials or customer data in Git or logs.
- Paid providers stay within their configured spend caps.
- No destructive data actions or history rewrites without the owner's go-ahead.

## Working practice

Finish the authorized outcome and measure the simplest baseline first. If results stall, revisit assumptions and retain failed evidence. Keep independent checks separate and update [status](STATE.md), [mission](MISSION.md) and [lessons](MEMORY.md) when their evidence changes.
