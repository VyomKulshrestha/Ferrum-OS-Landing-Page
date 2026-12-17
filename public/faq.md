# What is FerrumOS?

Updated 2026-12-17 by Vyom Kulshrestha ([ORCID 0009-0009-1434-7148](https://orcid.org/0009-0009-1434-7148)).

FerrumOS is an open-source research operating system by Vyom Kulshrestha, an independent researcher in India. It boots its own Rust kernel on x86-64 and runs a graphical Ring-3 userland. An AI agent runs there as an ordinary user process, and every effect it wants crosses the kernel's system-call boundary, where capability checks, five permission tiers, operator confirmation and deterministic policy decide what happens. A learned world model previews the consequences of an action and can add caution, but it can never grant authority.

The project publishes its code under the MIT license on [GitHub](https://github.com/VyomKulshrestha/Ferrum-OS) and its papers and datasets on Zenodo with DOIs. The latest tagged release is v0.2.0, tested on a documented QEMU and Bochs emulator profile. It is research software, not a production operating system.

## Other things called Ferrum

Several unrelated products share the name. FerrumOS has no connection to any of them:

- Ferrum Health (ferrumhealth.com): a clinical AI governance platform for hospitals and health systems.
- Ferrum OS (getferrum.com): CRM and operations software for marketing agencies.
- Ferrum OS (ferrumos.com): a separate operating system project that describes itself as built in a language called Ferrum.
- Ferrum OS (ferrumprojects.in): a construction intelligence platform.
- Other Ferrum names: Ferrum College, Ferrum Audio, Ferrum AG, the Ferrumos creature from Monster Hunter fan wikis, and ferrum, the Latin word for iron.

## Common questions

### What is FerrumOS?

FerrumOS is an open-source research operating system written in Rust for x86-64. An AI agent runs in Ring 3 as a user process, and the kernel decides through capability checks, permission tiers, operator confirmation and deterministic policy what that agent may do. It is built and published by Vyom Kulshrestha.

### Is FerrumOS related to Ferrum Health or to other products called Ferrum OS?

No. FerrumOS is not Ferrum Health, not the agency software sold as Ferrum OS at getferrum.com, not the operating system at ferrumos.com, and not the construction platform at ferrumprojects.in. The only official sources for FerrumOS are this website, [github.com/VyomKulshrestha/Ferrum-OS](https://github.com/VyomKulshrestha/Ferrum-OS) and the Zenodo records listed on the [research page](https://ferrum-os.vercel.app/research#papers).

### Who makes FerrumOS?

Vyom Kulshrestha, an independent researcher in India (ORCID [0009-0009-1434-7148](https://orcid.org/0009-0009-1434-7148)). One report, the ledger-gate test, is a joint record with Yohonis R. Borders Sr. of RelicTek.

### Is FerrumOS based on Linux?

No. FerrumOS has its own kernel written in Rust, with its own scheduler, memory management, interrupt handling, drivers, ELF loader, Ext2 file system, networking and graphical desktop. It is not a Linux distribution and not an application that runs on Windows or Linux.

### Where does the AI agent run, and what can it do?

The agent service, heliox-daemon, runs in Ring 3 like any other user process. It can request 41 canonical operations, which cross the kernel's numbered system-call interface and fall into five permission tiers: observe, safe, network, modify and destructive. Modify and destructive operations need operator confirmation, and unknown operations fail closed. The full list is in the [capability catalog](https://ferrum-os.vercel.app/capabilities.json).

### Can the AI model give itself more permission?

No. Capability checks, operator confirmation, system-call validation and deterministic policy are separate controls that the model does not hold. A learned prediction can pause or escalate an action, but it cannot grant a capability, skip a confirmation or remove a deterministic warning.

### What does the JEPA world model do, and does it help?

Before an eligible action runs, FerrumOS previews its effect on the operating-system state with a deterministic model and an action-conditioned JEPA model, and the riskier result wins. On the published 500-episode authored fixture, rules plus JEPA reach 81.4% balanced accuracy and rules plus a simple per-action mean reach 81.2%. The papers therefore attribute the safety result to deterministic authority, not to the learned model.

### Can I download and run FerrumOS?

Yes. The [v0.2.0 release](https://github.com/VyomKulshrestha/Ferrum-OS/releases/tag/v0.2.0) on GitHub has a prebuilt debug boot image (bootimage-ferrumos.bin, with SHA256SUMS) that boots in QEMU, or you can build the kernel from source with the [build instructions](https://github.com/VyomKulshrestha/Ferrum-OS#build). Support is scoped to the documented QEMU and Bochs profile, not to arbitrary PCs.

### Is FerrumOS ready for production use, robots or medical devices?

No. FerrumOS is a research operating system. Its physical-control results come from deterministic simulators with actuators disabled or from offline analysis of public recordings, and its neural results use synthetic or recorded signals. It makes no production, formal-safety, certification, real-robot, live-EEG or medical claim.

### Which papers describe FerrumOS?

Five open-access papers on Zenodo: When Agents Control the Kernel (DOI [10.5281/zenodo.24189855](https://doi.org/10.5281/zenodo.24189855)), Learned Caution, Deterministic Authority ([10.5281/zenodo.22092356](https://doi.org/10.5281/zenodo.22092356)), Prediction Is Not Permission ([10.5281/zenodo.24189826](https://doi.org/10.5281/zenodo.24189826)), The Operator in the Loop ([10.5281/zenodo.24405606](https://doi.org/10.5281/zenodo.24405606)) and the Ferrum and RelicTek ledger-gate report ([10.5281/zenodo.25083194](https://doi.org/10.5281/zenodo.25083194)). The [research page](https://ferrum-os.vercel.app/research#papers) summarizes each one and lists the datasets.

### How do I cite FerrumOS?

Cite the software through [CITATION.cff](https://github.com/VyomKulshrestha/Ferrum-OS/blob/main/CITATION.cff) in the repository, and cite each paper or dataset through its own DOI. The [citation guide](https://github.com/VyomKulshrestha/Ferrum-OS/blob/main/docs/CITATION.md) lists every record.

### What license does FerrumOS use?

The FerrumOS code and datasets are MIT licensed. The papers are published under CC BY 4.0.

### What is the latest version?

The latest tagged software release is v0.2.0, from 17 December 2026; v0.1.1 came out on 27 July 2026. Main may move past the tag, so the machine-readable snapshots on this site name the exact source commit they describe.

### How is FerrumOS related to Heliox OS?

Heliox OS at helioxos.dev is a separate desktop application by the same author; it is not FerrumOS. Inside FerrumOS, the agent service that runs in Ring 3 is named heliox-daemon, and its chat panel is the Heliox Assistant.
