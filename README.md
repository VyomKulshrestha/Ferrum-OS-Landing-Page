# FerrumOS landing page

The public cinematic and evidence layer for [FerrumOS](https://github.com/VyomKulshrestha/Ferrum-OS), a bootable Rust x86-64 agentic and simulator-backed cyber-physical research operating system where an AI agent runs in Ring 3 and learned predictions can add caution but never grant authority.

## Experience

The landing page is one continuous eight-leg camera journey:

1. Rust kernel forge
2. Ring-3 authority boundary
3. Graphical userland
4. Capability-gated action foundry
5. Deterministic + JEPA future preview
6. Reproducible evidence vault
7. Bounded physical and neural research
8. Open-source horizon

Scenes 2–8 were conditioned from lossless PNGs extracted from the prior source clip; delivery media enforce measured PSNR ≥30 dB handoffs. Technical copy remains semantic HTML rather than generated text inside video.

## Evidence surfaces

- `/proof` — measured results, baselines, and limitations
- `/research` — world-model, physical simulator, and neural claim boundaries, plus every published paper and dataset with its DOI
- `/faq` and `/faq.md` — what FerrumOS is, what it is not (other products named Ferrum), and common questions, with FAQPage structured data
- `/what-is-ferrumos.md` — canonical identity page for search engines and AI assistants
- `/capabilities.json` — machine-readable system surface
- `/benchmarks.json` — machine-readable benchmark summary
- `/proof.md`, `/research.md`, `/llms.txt`, and `/llms-full.txt` — compact and full agent-readable context
- `/releases.json` and `/changelog.md` — release-versus-main boundaries
- `/.well-known/ferrumos-docs.json`, `/.well-known/api-catalog`, and `/openapi.json` — read-only documentation discovery; never runtime-control endpoints

The capability and benchmark documents identify the exact FerrumOS source commit and SHA-256 content hash used for each website snapshot. Refresh them from a sibling FerrumOS checkout with:

```bash
node scripts/sync-public-evidence.mjs ../cursor-os-base public
```

FerrumOS v0.1.1 is a research OS and QEMU appliance. Current-main cyber-physical results are local simulator-backed software evidence; neural results are synthetic/recorded evidence only, and no installed third-party deployment, native hypervisor, formal-safety, medical, live-EEG, real-robot, hard-real-time, or broad-PC-compatibility claim is made.

## Local development

```bash
npm ci
npm run dev
```

Run the production checks:

```bash
npm run check
```

Run the credential-free visibility source-readiness audit:

```bash
npm run audit:visibility
```

The audit does not call or pretend to sample ChatGPT, Gemini, or another assistant. Real responses can be recorded separately as JSONL and evaluated with `node scripts/run-visibility-audit.mjs --responses <captures.jsonl>`. The monthly workflow uploads a source-readiness artifact and notifies IndexNow using the deployed public ownership-verification key. IndexNow keys are intentionally public validation tokens, not provider credentials or private secrets.

The continuous visual journey and its handoff/quality rules are documented in [`docs/CINEMATIC_ROUTE.md`](docs/CINEMATIC_ROUTE.md).

The site is a Vite multipage build deployed with Vercel.

## Primary research

- [When Agents Control the Kernel, technical report v1.3](https://doi.org/10.5281/zenodo.24189855)
- [Learned Caution, Deterministic Authority, technical report v1.1](https://doi.org/10.5281/zenodo.22092356)
- [Prediction Is Not Permission, technical report v1.4](https://doi.org/10.5281/zenodo.24189826)
- [The Operator in the Loop, preprint v1.0](https://doi.org/10.5281/zenodo.24405606)
- [Ferrum and RelicTek ledger gate, report v1.0](https://doi.org/10.5281/zenodo.25083194)
- [World-model dataset v1.0.0](https://doi.org/10.5281/zenodo.21829193)
- [Frozen research release](https://github.com/VyomKulshrestha/Ferrum-OS/releases/tag/world-model-study-v1.0.0)

When a paper is added, update `research.html`, `public/research.md`, `public/llms.txt`, `public/llms-full.txt`, `public/index.md`, `public/what-is-ferrumos.md`, the home page JSON-LD and `PAPER_DOIS` in `tests/site.test.mjs`.

## License

MIT
