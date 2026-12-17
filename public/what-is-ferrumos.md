# What is FerrumOS?

Updated 2026-12-17. Canonical identity page for FerrumOS.

## Identity

- Name: FerrumOS. Also written Ferrum OS or Ferrum-OS.
- What it is: an open-source research operating system with its own Rust kernel for x86-64 and a graphical Ring-3 userland, in which an AI agent runs as an ordinary user process under kernel-enforced capabilities.
- Author: Vyom Kulshrestha, independent researcher, India. ORCID: https://orcid.org/0009-0009-1434-7148
- Website: https://ferrum-os.vercel.app/
- Source code: https://github.com/VyomKulshrestha/Ferrum-OS (MIT license)
- Latest tagged release: v0.2.0, 17 December 2026. Source archives plus a prebuilt debug QEMU boot image with SHA256SUMS.
- Tested platform: a documented QEMU and Bochs emulator profile on x86-64.
- Papers: five open-access papers on Zenodo under CC BY 4.0, listed below.

## How it works, in one paragraph

The agent service, heliox-daemon, runs in Ring 3. It can request 41 canonical operations through the kernel's numbered system-call interface, grouped into five permission tiers (observe, safe, network, modify, destructive). Modify and destructive operations need operator confirmation, and unknown operations fail closed. Before an eligible action runs, a deterministic model and an action-conditioned JEPA world model preview its effect, and the riskier result wins. The learned model can add caution; it cannot grant a capability, skip a confirmation or remove a deterministic warning.

## What FerrumOS is not

- Not Ferrum Health (ferrumhealth.com), a clinical AI governance platform for health systems.
- Not the Ferrum OS agency software at getferrum.com.
- Not the operating system at ferrumos.com, which describes itself as built in a language called Ferrum.
- Not the Ferrum OS construction platform at ferrumprojects.in.
- Not Ferrum College, Ferrum Audio, Ferrum AG or the Ferrumos creature from Monster Hunter fan wikis.
- Not a Linux distribution, not an application on Windows or Linux, and not Heliox OS (helioxos.dev), which is a separate desktop application by the same author.
- Not a production operating system, a certified safety platform, a robot controller or a medical device.

## Papers

- [When Agents Control the Kernel: A JEPA World Model Safety Gate with Empirical False-Negative Decomposition](https://doi.org/10.5281/zenodo.24189855). Technical report v1.3, 2026-11-13, Vyom Kulshrestha, CC BY 4.0. DOI 10.5281/zenodo.24189855. FerrumOS turns agent output into 41 canonical actions and screens each one with a deterministic transition model and an action-conditioned JEPA model before capability-gated syscalls. On a 500-episode authored fixture, rules plus JEPA reach 81.4% balanced accuracy and rules plus a per-action mean reach 81.2%, so the report attributes the safety result to deterministic authority rather than to the learned model.
- [Learned Caution, Deterministic Authority: A Calibration-First Runtime Boundary for Action-Conditioned Latent World Models in Cyber-Physical Systems](https://doi.org/10.5281/zenodo.22092356). Technical report v1.1, 2026-08-25, Vyom Kulshrestha, CC BY 4.0. DOI 10.5281/zenodo.22092356. A compact action-conditioned JEPA may reject or escalate a physical action but can never permit one. A selection-blinded 512-case PyBullet simulation benchmark records 79 unshielded collisions and zero observed shielded collisions; the deterministic rule accounts for all observed collision avoidance.
- [Prediction Is Not Permission: Cross-Domain World Models Under Deterministic Runtime Authority](https://doi.org/10.5281/zenodo.24189826). Technical report v1.4, 2026-11-13, Vyom Kulshrestha, CC BY 4.0. DOI 10.5281/zenodo.24189826. Separates six kinds of evidence for learned world models that run under deterministic authority and keeps every study and failure, including registered studies on public HAI control-testbed and server recordings. On 58 attacks staged on the HAI 22.04 testbed, a world model trained only on normal operation flags 44 at about one false-alarm episode per day.
- [The Operator in the Loop: LLM Agents Loosen Alarm Settings Under Repeated True Alarms, Attack or Not, and a Deterministic Gate Holds the Ceiling](https://doi.org/10.5281/zenodo.24405606). Preprint v1.0, 2026-11-21, Vyom Kulshrestha, CC BY 4.0. DOI 10.5281/zenodo.24405606. A registered study in which LLM agents review alarms from recorded Tennessee Eastman runs and may change alarm settings. Without a policy or a gate, the agents moved settings beyond a change-control ceiling in most loud-campaign episodes; in the full grid they did so on benign twins with the same alarm log as well. A deterministic gate outside the model admitted no change beyond the ceiling.
- [Ferrum and RelicTek ledger gate: a joint test of a kernel-held XRPL Testnet signing key with external signed verdicts](https://doi.org/10.5281/zenodo.25083194). Report v1.0, 2026-12-12, Vyom Kulshrestha and Yohonis R. Borders Sr., CC BY 4.0. DOI 10.5281/zenodo.25083194. A joint test with RelicTek of whether a ring-3 process can get an XRPL Testnet payment signed or landed when the FerrumOS kernel holds the only signing key and signs only after its capability check, its local policy and, in one arm, a signed verdict from RelicTek's service. No counted record exits clean; the report traces each failure line and each step that did not run.

## Datasets

- [FerrumOS World-Model Safety Dataset v1.0.0](https://doi.org/10.5281/zenodo.21829193). 2026-08-07, MIT. DOI 10.5281/zenodo.21829193. 13,697 accounted state-action-next-state transitions from 3,639 QEMU episodes, with a data card, schema, checksums, an episode-split audit and verification scripts. Supports When Agents Control the Kernel.
- [FerrumOS Physical JEPA Safety-Runtime Simulation Evidence Dataset v1.0.0](https://doi.org/10.5281/zenodo.22092320). 2026-08-25, MIT. DOI 10.5281/zenodo.22092320. Deterministic-simulator calibration and held-out transitions, two sealed 512-case PyBullet catalogs, registered protocols, results and reproduction sources. Supports Learned Caution, Deterministic Authority.
- [FerrumOS Incident-Dynamics and Real-Telemetry Evidence Dataset v1.0.0](https://doi.org/10.5281/zenodo.23473185). 2026-10-19, MIT. DOI 10.5281/zenodo.23473185. Protocols, selection records, results, ledgers, compact models and code for the registered incident-dynamics and real-telemetry studies in Prediction Is Not Permission. Upstream HAI and SMD recordings are not redistributed.

## Claim boundary

Physical-control results come from deterministic simulators with actuators disabled or from offline analysis of public recordings. Neural results use synthetic or recorded signals. On the published OS fixture, rules plus JEPA reach 81.4% balanced accuracy against 81.2% for a per-action mean baseline, so the papers attribute the safety result to deterministic authority. Nothing published establishes formal safety, certification, real-robot deployment, live-EEG accuracy or broad PC compatibility.

## More

- Questions and answers: https://ferrum-os.vercel.app/faq.md
- Research overview: https://ferrum-os.vercel.app/research.md
- Evidence and limitations: https://ferrum-os.vercel.app/proof.md
- Citation guide: https://github.com/VyomKulshrestha/Ferrum-OS/blob/main/docs/CITATION.md
