# FerrumOS public changelog

## v0.2.0, latest tagged software release, 17 December 2026

FerrumOS v0.2.0 is the first software release since v0.1.1 and collects about 890 commits. The release has a prebuilt debug boot image (`bootimage-ferrumos.bin`, built by CI from the tagged commit) with `SHA256SUMS`, so it boots in QEMU without a build. Cite the commit and content hashes in `capabilities.json` and `benchmarks.json` for any count taken from this snapshot; the repository README evidence snapshot is the current record.

- [Release page and notes](https://github.com/VyomKulshrestha/Ferrum-OS/releases/tag/v0.2.0)
- The shell's `syscalls` command lists all 68 calls, 0 to 67, from one table in the kernel; the build fails if a call is added without an entry.

Since v0.1.1:

- A simulator-backed cyber-physical software tier: deterministic evidence sessions, replay and faults, virtual devices, simulator bridges, supervision and watchdogs, ROS 2/MQTT/CAN conformance, actuator-disabled delivery, bounded neural proposals and host-managed cells.
- A physical JEPA that may add caution inside a digest-bound simulator session and stays shadow-only for hardware-in-the-loop and live delivery.
- Kernel hardening: 52 defects fixed over four audit rounds, with run-time tests wherever one could reach the defect, then SMEP and SMAP where the CPU reports them, a per-process kernel heap cap, guard pages, sender identity on IPC, version-checked file write, delete and exec, and pointer and focus targets, so an operator approval binds to the exact file version or window it was given for. The syscall ABI grew from 47 calls at v0.1.1 to 68.
- Papers: When Agents Control the Kernel v1.3, Prediction Is Not Permission v1.4, The Operator in the Loop v1.0, and the joint ledger-gate report with RelicTek. The [research page](https://ferrum-os.vercel.app/research#papers) lists every DOI.

- [Compare v0.1.1 with v0.2.0](https://github.com/VyomKulshrestha/Ferrum-OS/compare/v0.1.1...v0.2.0)
- [Current commits](https://github.com/VyomKulshrestha/Ferrum-OS/commits/main)

## v0.1.1, 27 July 2026

FerrumOS v0.1.1 (27 July 2026) had source archives only. It is a research OS and documented QEMU/Bochs appliance, not a production-ready general-purpose OS.

- [Release page](https://github.com/VyomKulshrestha/Ferrum-OS/releases/tag/v0.1.1)
- [Source at v0.1.1](https://github.com/VyomKulshrestha/Ferrum-OS/tree/v0.1.1)

## world-model-study-v1.0.0, frozen research artifact

This frozen research release accompanies version 1.0 of the technical report and the versioned dataset. Its authored fixture does not establish formal safety or a material JEPA advantage over the simple per-action mean baseline.

- [Research release](https://github.com/VyomKulshrestha/Ferrum-OS/releases/tag/world-model-study-v1.0.0)
- [Technical report v1.0](https://doi.org/10.5281/zenodo.21829808); the current version is [v1.3](https://doi.org/10.5281/zenodo.24189855)
- [Dataset](https://doi.org/10.5281/zenodo.21829193)
