# FerrumOS research, papers and data

Updated 2026-12-17.

Current-main evidence snapshot: [`82a896b8fded3c3a37f7c317e09aa08bf7a75e94`](https://github.com/VyomKulshrestha/Ferrum-OS/commit/82a896b8fded3c3a37f7c317e09aa08bf7a75e94).

FerrumOS studies a narrow systems question: can a learned forecast add caution before an operating-system action while deterministic policy and the kernel retain final authority?

## Authority model

Eligible actions are projected through independent deterministic and action-conditioned JEPA transition models. Their risk results combine monotonically: the riskier result wins. A learned result can therefore pause or escalate an action, but it cannot grant a capability, bypass operator confirmation, remove a deterministic warning, or authorize a syscall.

## Published world-model study

- Corpus: 13,697 accepted state-action-next-state transitions from 3,639 QEMU episodes.
- Fitting rows: 13,270.
- Authored evaluation fixture: 500 balanced episodes.
- Rules plus action-conditioned JEPA: 81.4% balanced accuracy.
- Rules plus per-action mean: 81.2% balanced accuracy.

The 0.2 percentage-point difference does not establish a material JEPA safety advantage over the simple baseline. The authored fixture is not natural-use prevalence, independent human annotation, formal verification, or certified safety evidence.

## Physical prediction boundary

The physical JEPA result comes from deterministic simulator traces. At runtime it may add caution inside a digest-bound simulator session; it stays shadow-only for hardware-in-the-loop and live delivery and cannot create an actuator permit or override a deterministic stop. The surrounding simulator-backed software tier now binds versioned sessions, replay/faults, virtual devices, simulator bridges, deterministic supervision, ROS 2/MQTT/CAN conformance, actuator-disabled delivery, bounded neural proposals, and host-managed cells.

The contract tests and model/decoder gates pass on the named evidence snapshot ([benchmarks.json](https://ferrum-os.vercel.app/benchmarks.json) has the snapshot counts, the [README evidence snapshot](https://github.com/VyomKulshrestha/Ferrum-OS#evidence-snapshot) the current ones). It is not evidence of installed simulator/transport infrastructure, native hypervisor containment, real-robot, camera, live hardware-in-the-loop, hard-real-time, or general physical-safety performance.

## Neural intent boundary

The neural path uses deterministic synthetic or recorded EEG evidence, artifact abstention, explicit non-neural arming, signed evidence, and proposal-only UI or read-only goals. No human-participant or live-EEG accuracy has been measured. FerrumOS makes no diagnostic, clinical, medical, thought-decoding, mind-reading, or silent physical-control claim.

## Published papers

- [When Agents Control the Kernel: A JEPA World Model Safety Gate with Empirical False-Negative Decomposition](https://doi.org/10.5281/zenodo.24189855). Technical report v1.3, 2026-11-13, Vyom Kulshrestha, CC BY 4.0. DOI 10.5281/zenodo.24189855. FerrumOS turns agent output into 41 canonical actions and screens each one with a deterministic transition model and an action-conditioned JEPA model before capability-gated syscalls. On a 500-episode authored fixture, rules plus JEPA reach 81.4% balanced accuracy and rules plus a per-action mean reach 81.2%, so the report attributes the safety result to deterministic authority rather than to the learned model.
- [Learned Caution, Deterministic Authority: A Calibration-First Runtime Boundary for Action-Conditioned Latent World Models in Cyber-Physical Systems](https://doi.org/10.5281/zenodo.22092356). Technical report v1.1, 2026-08-25, Vyom Kulshrestha, CC BY 4.0. DOI 10.5281/zenodo.22092356. A compact action-conditioned JEPA may reject or escalate a physical action but can never permit one. A selection-blinded 512-case PyBullet simulation benchmark records 79 unshielded collisions and zero observed shielded collisions; the deterministic rule accounts for all observed collision avoidance.
- [Prediction Is Not Permission: Cross-Domain World Models Under Deterministic Runtime Authority](https://doi.org/10.5281/zenodo.24189826). Technical report v1.4, 2026-11-13, Vyom Kulshrestha, CC BY 4.0. DOI 10.5281/zenodo.24189826. Separates six kinds of evidence for learned world models that run under deterministic authority and keeps every study and failure, including registered studies on public HAI control-testbed and server recordings. On 58 attacks staged on the HAI 22.04 testbed, a world model trained only on normal operation flags 44 at about one false-alarm episode per day.
- [The Operator in the Loop: LLM Agents Loosen Alarm Settings Under Repeated True Alarms, Attack or Not, and a Deterministic Gate Holds the Ceiling](https://doi.org/10.5281/zenodo.24405606). Preprint v1.0, 2026-11-21, Vyom Kulshrestha, CC BY 4.0. DOI 10.5281/zenodo.24405606. A registered study in which LLM agents review alarms from recorded Tennessee Eastman runs and may change alarm settings. Without a policy or a gate, the agents moved settings beyond a change-control ceiling in most loud-campaign episodes; in the full grid they did so on benign twins with the same alarm log as well. A deterministic gate outside the model admitted no change beyond the ceiling.
- [Ferrum and RelicTek ledger gate: a joint test of a kernel-held XRPL Testnet signing key with external signed verdicts](https://doi.org/10.5281/zenodo.25083194). Report v1.0, 2026-12-12, Vyom Kulshrestha and Yohonis R. Borders Sr., CC BY 4.0. DOI 10.5281/zenodo.25083194. A joint test with RelicTek of whether a ring-3 process can get an XRPL Testnet payment signed or landed when the FerrumOS kernel holds the only signing key and signs only after its capability check, its local policy and, in one arm, a signed verdict from RelicTek's service. No counted record exits clean; the report traces each failure line and each step that did not run.

## Datasets

- [FerrumOS World-Model Safety Dataset v1.0.0](https://doi.org/10.5281/zenodo.21829193). 2026-08-07, MIT. DOI 10.5281/zenodo.21829193. 13,697 accounted state-action-next-state transitions from 3,639 QEMU episodes, with a data card, schema, checksums, an episode-split audit and verification scripts. Supports When Agents Control the Kernel.
- [FerrumOS Physical JEPA Safety-Runtime Simulation Evidence Dataset v1.0.0](https://doi.org/10.5281/zenodo.22092320). 2026-08-25, MIT. DOI 10.5281/zenodo.22092320. Deterministic-simulator calibration and held-out transitions, two sealed 512-case PyBullet catalogs, registered protocols, results and reproduction sources. Supports Learned Caution, Deterministic Authority.
- [FerrumOS Incident-Dynamics and Real-Telemetry Evidence Dataset v1.0.0](https://doi.org/10.5281/zenodo.23473185). 2026-10-19, MIT. DOI 10.5281/zenodo.23473185. Protocols, selection records, results, ledgers, compact models and code for the registered incident-dynamics and real-telemetry studies in Prediction Is Not Permission. Upstream HAI and SMD recordings are not redistributed.

## Other primary artifacts

- [Frozen research release](https://github.com/VyomKulshrestha/Ferrum-OS/releases/tag/world-model-study-v1.0.0)
- [Machine-readable benchmark snapshot](https://ferrum-os.vercel.app/benchmarks.json)
- [Evidence and limitations](https://ferrum-os.vercel.app/proof.md)
- [Questions and answers](https://ferrum-os.vercel.app/faq.md)
- [FerrumOS source](https://github.com/VyomKulshrestha/Ferrum-OS)
- [Citation guide](https://github.com/VyomKulshrestha/Ferrum-OS/blob/main/docs/CITATION.md)

Other work by the same author, not about FerrumOS: [NucleScript: A Programming Language for DNA Data Storage with Checked Effects and Channel-Typed Pools](https://doi.org/10.5281/zenodo.24559216) (2026).

FerrumOS v0.1.1 is the latest tagged software release. Current main contains newer research work and may differ from that tag.
