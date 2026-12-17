# FerrumOS

FerrumOS is an open-source research operating system by Vyom Kulshrestha. It boots its own Rust x86-64 kernel and a real Ring-3 userland, where an AI agent runs as an ordinary process and every effect it wants is subject to kernel-enforced authority. A learned world model can add caution; it can never grant permission.

FerrumOS (also written Ferrum OS or Ferrum-OS) is not Ferrum Health, not the Ferrum OS agency software at getferrum.com and not the operating system at ferrumos.com. See [What is FerrumOS?](https://ferrum-os.vercel.app/what-is-ferrumos.md).

## Explore

- [Questions and answers](https://ferrum-os.vercel.app/faq.md)
- [Full public context](https://ferrum-os.vercel.app/llms-full.txt)
- [Measured evidence and limitations](https://ferrum-os.vercel.app/proof)
- [Research overview, papers and datasets](https://ferrum-os.vercel.app/research)
- [Per-operation capability catalog](https://ferrum-os.vercel.app/capabilities.json)
- [Benchmark and protocol snapshot](https://ferrum-os.vercel.app/benchmarks.json)
- [Source repository](https://github.com/VyomKulshrestha/Ferrum-OS)

## Papers

- [When Agents Control the Kernel: A JEPA World Model Safety Gate with Empirical False-Negative Decomposition](https://doi.org/10.5281/zenodo.24189855). Technical report v1.3, 2026-11-13, Vyom Kulshrestha, CC BY 4.0. DOI 10.5281/zenodo.24189855. FerrumOS turns agent output into 41 canonical actions and screens each one with a deterministic transition model and an action-conditioned JEPA model before capability-gated syscalls. On a 500-episode authored fixture, rules plus JEPA reach 81.4% balanced accuracy and rules plus a per-action mean reach 81.2%, so the report attributes the safety result to deterministic authority rather than to the learned model.
- [Learned Caution, Deterministic Authority: A Calibration-First Runtime Boundary for Action-Conditioned Latent World Models in Cyber-Physical Systems](https://doi.org/10.5281/zenodo.22092356). Technical report v1.1, 2026-08-25, Vyom Kulshrestha, CC BY 4.0. DOI 10.5281/zenodo.22092356. A compact action-conditioned JEPA may reject or escalate a physical action but can never permit one. A selection-blinded 512-case PyBullet simulation benchmark records 79 unshielded collisions and zero observed shielded collisions; the deterministic rule accounts for all observed collision avoidance.
- [Prediction Is Not Permission: Cross-Domain World Models Under Deterministic Runtime Authority](https://doi.org/10.5281/zenodo.24189826). Technical report v1.4, 2026-11-13, Vyom Kulshrestha, CC BY 4.0. DOI 10.5281/zenodo.24189826. Separates six kinds of evidence for learned world models that run under deterministic authority and keeps every study and failure, including registered studies on public HAI control-testbed and server recordings. On 58 attacks staged on the HAI 22.04 testbed, a world model trained only on normal operation flags 44 at about one false-alarm episode per day.
- [The Operator in the Loop: LLM Agents Loosen Alarm Settings Under Repeated True Alarms, Attack or Not, and a Deterministic Gate Holds the Ceiling](https://doi.org/10.5281/zenodo.24405606). Preprint v1.0, 2026-11-21, Vyom Kulshrestha, CC BY 4.0. DOI 10.5281/zenodo.24405606. A registered study in which LLM agents review alarms from recorded Tennessee Eastman runs and may change alarm settings. Without a policy or a gate, the agents moved settings beyond a change-control ceiling in most loud-campaign episodes; in the full grid they did so on benign twins with the same alarm log as well. A deterministic gate outside the model admitted no change beyond the ceiling.
- [Ferrum and RelicTek ledger gate: a joint test of a kernel-held XRPL Testnet signing key with external signed verdicts](https://doi.org/10.5281/zenodo.25083194). Report v1.0, 2026-12-12, Vyom Kulshrestha and Yohonis R. Borders Sr., CC BY 4.0. DOI 10.5281/zenodo.25083194. A joint test with RelicTek of whether a ring-3 process can get an XRPL Testnet payment signed or landed when the FerrumOS kernel holds the only signing key and signs only after its capability check, its local policy and, in one arm, a signed verdict from RelicTek's service. No counted record exits clean; the report traces each failure line and each step that did not run.

## Claim boundary

FerrumOS v0.2.0 (17 December 2026) is the latest tagged software release. Main contains research beyond the OS itself, including a simulator-backed cyber-physical tier whose contract tests and model/decoder gates pass in the named evidence snapshot; the repository README gives the current counts. FerrumOS is not a production-ready general-purpose OS or certified safety platform; no installed simulator/transport, native hypervisor, live EEG, medical, real robot, hard-real-time, or broad physical-PC claim is made.
