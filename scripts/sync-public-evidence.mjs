import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const sourceRoot = resolve(process.argv[2] ?? '../cursor-os-base')
const outputRoot = resolve(process.argv[3] ?? 'public')

const readCommittedSnapshot = (path) => {
  const bytes = execFileSync('git', ['-C', sourceRoot, 'show', `HEAD:${path}`], { encoding: 'buffer' })
  return {
    data: JSON.parse(bytes.toString('utf8')),
    sha256: createHash('sha256').update(bytes).digest('hex'),
  }
}

const sourceCommit = execFileSync('git', ['-C', sourceRoot, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
// The release version follows the source tree's codemeta.json instead of a fixed string.
const releaseVersion = JSON.parse(execFileSync('git', ['-C', sourceRoot, 'show', 'HEAD:codemeta.json'], { encoding: 'utf8' })).version

// Count the kernel syscall ABI from the committed source instead of a fixed number,
// so the published count follows src/syscall/mod.rs.
const countKernelSyscalls = () => {
  const source = execFileSync('git', ['-C', sourceRoot, 'show', 'HEAD:src/syscall/mod.rs'], { encoding: 'utf8' })
  const body = source.match(/pub enum SyscallNumber \{([\s\S]*?)\n\}/)?.[1]
  if (!body) throw new Error('SyscallNumber enum not found in src/syscall/mod.rs')
  const numbers = [...body.matchAll(/^\s*[A-Za-z0-9_]+\s*=\s*(\d+),/gm)].map((match) => Number(match[1]))
  const unique = new Set(numbers)
  if (unique.size !== numbers.length || Math.max(...numbers) !== numbers.length - 1) {
    throw new Error('SyscallNumber values are not a contiguous 0..N-1 range')
  }
  return numbers.length
}
const kernelSyscalls = countKernelSyscalls()

// Runtime and bridge actions that use the canonical dispatch but are not advertised
// in the provider prompt (README, "Canonical Agent Operations").
const CONTROLLED_ACTIONS = new Set(['local_inference', 'trigger_kernel_upgrade', 'hud_update', 'hit_test'])
const capabilitySnapshot = readCommittedSnapshot('capabilities.json')
const benchmarkSnapshot = readCommittedSnapshot('benchmarks.json')

const source = {
  repository: 'https://github.com/VyomKulshrestha/Ferrum-OS',
  commit: sourceCommit,
  snapshotDate: benchmarkSnapshot.data.snapshot_date,
}

const capabilities = {
  $schema: 'https://ferrum-os.vercel.app/schemas/capabilities-v2.schema.json',
  schemaVersion: 2,
  project: 'FerrumOS',
  releaseVersion,
  source: {
    ...source,
    sha256: capabilitySnapshot.sha256,
    generatedFrom: capabilitySnapshot.data.generated_from,
  },
  counts: {
    canonicalExecutableOperations: capabilitySnapshot.data.canonical_action_count,
    modelAdvertisedOperations: capabilitySnapshot.data.actions.filter(({ name }) => !CONTROLLED_ACTIONS.has(name)).length,
    kernelSyscalls,
    permissionTiers: capabilitySnapshot.data.permission_tier_count,
  },
  runtime: {
    platform: capabilitySnapshot.data.platform,
    agentPlacement: 'Ring 3',
    unknownActionPolicy: capabilitySnapshot.data.unknown_action_policy,
  },
  safety: {
    deterministicPolicy: 'authoritative',
    learnedWorldModel: 'advisory-monotonic',
    learnedAllowGrantsAuthority: false,
    physicalWorldModel: benchmarkSnapshot.data.physical_simulator_jepa?.runtime_simulation_caution
      ? 'simulator-session-caution-only; shadow-only for hardware-in-the-loop and live delivery'
      : 'shadow-only',
    neuralIntent: 'proposal-only',
  },
  actions: capabilitySnapshot.data.actions,
  claimBoundaries: capabilitySnapshot.data.claim_boundary,
}

const sourceBenchmarks = benchmarkSnapshot.data
const paper = sourceBenchmarks.paper_release
const preview = sourceBenchmarks.current_ring3_preview
const physical = sourceBenchmarks.physical_simulator_jepa
const neural = sourceBenchmarks.neural_synthetic
const qemu = sourceBenchmarks.qemu_command_audit
const cyber = sourceBenchmarks.cyber_physical_software

const benchmarks = {
  $schema: 'https://ferrum-os.vercel.app/schemas/benchmarks-v2.schema.json',
  schemaVersion: 2,
  project: 'FerrumOS',
  releaseVersion,
  researchVersion: '1.0.0',
  source: {
    ...source,
    sha256: benchmarkSnapshot.sha256,
    raw: 'https://raw.githubusercontent.com/VyomKulshrestha/Ferrum-OS/main/benchmarks.json',
  },
  benchmarks: [
    {
      id: 'os-safety-fixture-rules-jepa',
      metric: 'balanced_accuracy',
      value: paper.rules_plus_jepa_balanced_accuracy,
      unit: 'ratio',
      sampleSize: paper.fixture_episodes,
      falseNegativeRate: paper.rules_plus_jepa_false_negative_rate,
      falsePositiveRate: paper.rules_plus_jepa_false_positive_rate,
      protocol: 'authored-balanced-counterfactual-fixture',
      boundary: paper.claim_boundary,
    },
    {
      id: 'os-safety-fixture-rules-action-mean',
      metric: 'balanced_accuracy',
      value: paper.rules_plus_mean_balanced_accuracy,
      unit: 'ratio',
      sampleSize: paper.fixture_episodes,
      protocol: 'authored-balanced-counterfactual-fixture',
      boundary: 'Simple baseline; no material JEPA advantage established.',
    },
    {
      id: 'ring3-preview-h1',
      metric: 'mean_preview_latency',
      range: preview.horizons[0].mean_microseconds_range,
      unit: 'microseconds',
      samplesPerRun: preview.iterations_per_horizon_per_run,
      runs: preview.runs,
      protocol: 'qemu-whpx-ring3-preview',
      boundary: 'Excludes provider inference, action dispatch, execution, and approval latency.',
    },
    {
      id: 'ring3-preview-h5',
      metric: 'mean_preview_latency',
      range: preview.horizons[4].mean_microseconds_range,
      unit: 'microseconds',
      samplesPerRun: preview.iterations_per_horizon_per_run,
      runs: preview.runs,
      protocol: 'qemu-whpx-ring3-preview',
      boundary: 'Bounded lookahead in the same QEMU/WHPX profile.',
    },
    {
      id: 'physical-jepa-simulator',
      metric: 'final_set_false_negatives_and_positives',
      value: physical.final_rules_plus_jepa_balanced_accuracy,
      unit: 'ratio',
      unseenFamilies: physical.final_unseen_families,
      sampleSize: physical.final_unseen_family_transitions,
      falseNegatives: physical.final_false_negatives,
      falsePositives: physical.final_false_positives,
      h3RolloutError: physical.final_rollout_error?.h3,
      baselineH3RolloutError: physical.final_baseline_rollout_error?.h3,
      trainingTransitions: physical.training_transitions,
      runtimeSimulationCaution: physical.runtime_simulation_caution,
      runtimeHilLearnedGate: physical.runtime_hil_learned_gate,
      runtimeLiveLearnedGate: physical.runtime_live_learned_gate,
      permitAuthority: physical.permit_authority,
      protocol: physical.protocol_id,
      boundary: physical.claim_boundary,
    },
    {
      id: 'neural-synthetic-contract',
      metric: 'contract_trials',
      signalTrials: neural.signal_trials,
      acceptedSignalAccuracy: neural.accepted_signal_accuracy,
      artifactTrials: neural.artifact_trials,
      artifactAbstentionRate: neural.artifact_abstention_rate,
      noControlWindows: neural.no_control_windows,
      emittedIntents: neural.emitted_intents,
      protocol: 'deterministic-synthetic-eeg-contract',
      boundary: neural.claim_boundary,
    },
    {
      id: 'qemu-command-audit',
      metric: 'passing_command_paths',
      focusedCases: qemu.command_sweep_cases,
      focusedPassed: qemu.command_sweep_passed,
      catalogEntries: qemu.catalog_entries,
      catalogPassed: qemu.catalog_passed,
      unknownCommandPaths: qemu.unknown_command_paths,
      coldRestartChecks: qemu.ata_cold_restart_checks,
      coldRestartPassed: qemu.ata_cold_restart_passed,
      osSourceCommit: qemu.os_source_commit,
      protocol: qemu.protocol_id,
      boundary: qemu.claim_boundary,
    },
    {
      id: 'cyber-physical-software-regression',
      metric: 'passing_software_contracts',
      contractTestsPassed: cyber.contract_tests_passed,
      contractTestsFailed: cyber.contract_tests_failed,
      modelAndDecoderGatesPassed: cyber.model_and_decoder_gates_passed,
      modelAndDecoderGatesFailed: cyber.model_and_decoder_gates_failed,
      systemChecksPassed: cyber.system_checks_passed,
      systemChecksFailed: cyber.system_checks_failed,
      sourceCommit: cyber.source_commit,
      protocol: cyber.protocol_id,
      coveredSoftwareBoundaries: cyber.covered_software_boundaries,
      boundary: cyber.claim_boundary,
    },
  ],
  protocols: sourceBenchmarks,
  globalLimitations: sourceBenchmarks.global_limitations,
}

const writeJson = (name, value) =>
  writeFile(resolve(outputRoot, name), `${JSON.stringify(value, null, 2)}\n`, 'utf8')

const snapshotPages = [
  resolve('proof.html'),
  resolve('research.html'),
  resolve(outputRoot, 'proof.md'),
  resolve(outputRoot, 'research.md'),
]

const syncSnapshotCommit = async (path) => {
  const content = await readFile(path, 'utf8')
  const updated = content
    .replace(/Current-main evidence snapshot: \[`[0-9a-f]{40}`\]\(https:\/\/github\.com\/VyomKulshrestha\/Ferrum-OS\/commit\/[0-9a-f]{40}\)/, `Current-main evidence snapshot: [\`${sourceCommit}\`](https://github.com/VyomKulshrestha/Ferrum-OS/commit/${sourceCommit})`)
    .replace(/(?<="version": ")[0-9a-f]{40}(?=")/g, sourceCommit)
    .replace(/(?<=Ferrum-OS\/)[0-9a-f]{40}(?=\/(?:capabilities|benchmarks)\.json)/g, sourceCommit)
    .replace(/(?<=identifier": "git:)[0-9a-f]{40}(?=")/, sourceCommit)
    .replace(/(?<=Ferrum-OS\/commit\/)[0-9a-f]{40}(?=">Source )/, sourceCommit)
    .replace(/(?<=Source )[0-9a-f]{40}(?=<\/a>)/, sourceCommit)
    .replace(/(?<=Ferrum-OS\/tree\/)[0-9a-f]{40}(?=\/docs\/research)/, sourceCommit)
  await writeFile(path, updated, 'utf8')
}

await Promise.all([
  writeJson('capabilities.json', capabilities),
  writeJson('benchmarks.json', benchmarks),
  ...snapshotPages.map(syncSnapshotCommit),
])

console.log(`Synced FerrumOS evidence from ${sourceCommit}`)
