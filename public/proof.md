# FerrumOS evidence and limitations

Current-main evidence snapshot: [`82a896b8fded3c3a37f7c317e09aa08bf7a75e94`](https://github.com/VyomKulshrestha/Ferrum-OS/commit/82a896b8fded3c3a37f7c317e09aa08bf7a75e94).

Counts on this page come from capabilities.json and benchmarks.json at the source commit above, synced 17 December 2026. For later changes, the [README evidence snapshot](https://github.com/VyomKulshrestha/Ferrum-OS#evidence-snapshot) and [BENCHMARKS.md](https://github.com/VyomKulshrestha/Ferrum-OS/blob/main/docs/BENCHMARKS.md) are the current record.

FerrumOS is a bootable Rust x86-64 research operating system; v0.1.1 is its latest tagged release. Its agent runs in Ring 3 and all effects remain subject to kernel capabilities, operator confirmation where required, syscall validation, deterministic policy, and a monotonic predictive screening gate.

## Verified system surface

- 41 canonical executable operations
- 37 operations advertised directly to the model
- 68 kernel syscalls numbered 0 to 67 (`SyscallNumber` in `src/syscall/mod.rs`)
- 5 permission tiers
- Unknown operations fail closed
- A dated emulator audit passed 101/101 focused command cases, 81/81 exhaustive catalog entries and 3/3 copied-disk cold restarts for OS source [`f326e55`](https://github.com/VyomKulshrestha/Ferrum-OS/commit/f326e5500cc9446ddc56c6173125d5a9b6d6a0fe); its record is included in the snapshot above

## Simulator-backed cyber-physical software

- 163/163 deterministic contract tests passed across the physical runtime, signed neural protocol, `neurod`, and simulator bridge, at source `f326e55`.
- 91/91 physical-model, robustness, HAI-evidence and neural-decoder gates passed.
- 259/259 build and QEMU checks passed: the exact boot image, both command audits, cold-restart persistence, the booted bridge, the OS world-model checkpoints and the embedded local model.
- The software boundary covers versioned sessions, replay and faults, virtual devices, simulator connectors, deterministic supervision, ROS 2/MQTT/CAN conformance, actuator-disabled delivery, bounded neural proposals, host-managed cells, privacy, and reliability primitives.

This is local deterministic software regression, not proof of installed simulators or transports, physical clocks, live EEG, robot execution, hard-real-time behavior, native hypervisor containment, certification, or independent replication.

## World-model fixture

- Rules + JEPA: 81.4% balanced accuracy, 20.8% false-negative rate, 16.4% false-positive rate
- Rules + per-action mean: 81.2% balanced accuracy
- Corpus: 13,697 transitions from 3,639 QEMU episodes

This is a balanced authored counterfactual fixture. It is not natural-use prevalence, independent human annotation, live destructive execution, formal verification, or a certified safety result. The simple baseline result means no material JEPA safety advantage has been established on this fixture.

## Research boundaries

- The physical JEPA is simulator evidence: 0 false negatives and 39 false positives on the once-opened eight-family final set (20,480 transitions). At runtime it may add caution inside a digest-bound simulator session; it stays shadow-only for hardware-in-the-loop and live delivery.
- Neural evidence is deterministic and synthetic; there is no live-EEG or human accuracy claim.
- FerrumOS makes no medical, diagnostic, mind-reading, real-robot, camera-accuracy, hardware-in-the-loop, or learned actuator-permit claim.
- ROS 2, MQTT, CAN, Gazebo, and Webots are software-tested interfaces; no running third-party deployment is claimed.

## Primary sources

- [When Agents Control the Kernel, technical report v1.3](https://doi.org/10.5281/zenodo.24189855)
- [All papers with DOIs](https://ferrum-os.vercel.app/research#papers)
- [Dataset](https://doi.org/10.5281/zenodo.21829193)
- [Source repository](https://github.com/VyomKulshrestha/Ferrum-OS)
- [Benchmark definitions](https://github.com/VyomKulshrestha/Ferrum-OS/blob/main/docs/BENCHMARKS.md)
- [Versioned capability snapshot](https://ferrum-os.vercel.app/capabilities.json)
- [Versioned benchmark snapshot](https://ferrum-os.vercel.app/benchmarks.json)

## Release boundary

v0.1.1 is the latest tagged software release. Current main contains newer research work. The machine-readable snapshots carry a source commit and SHA-256 hash so a quantitative claim can be tied to exact evidence rather than silently attributed to the older tag.
