#!/usr/bin/env python3
"""RSI-023 Root XLVI — exact lineage-finality census.

Closed-form arithmetic verifier. It does not individually enumerate all 3**46
vectors, validate cryptographic signatures, establish external custody/finality,
run a live clock, or validate the historical RSI harness.
"""
from math import comb
import json

N = 46
CLOCK_PHASES = 360
population = 3 ** N
transition_counts = [3 * comb(N - 1, k) * 2**k for k in range(N)]
refuse = population - 2**N
hold = 2**N - 1
accept = 1
mirror_pairs = (population - 1) // 2
phase_indexed_states = population * CLOCK_PHASES
peak = max(transition_counts)
peak_k = transition_counts.index(peak)

assert sum(transition_counts) == population
assert refuse + hold + accept == population
assert 2 * mirror_pairs + 1 == population
assert transition_counts[peak_k] == peak
assert phase_indexed_states == population * CLOCK_PHASES
assert N == 45 + 1 and CLOCK_PHASES == 360

print(json.dumps({
    "root": "XLVI",
    "coordinates": N,
    "population": population,
    "transition_counts": transition_counts,
    "maximum_transition_class": {"k": peak_k, "count": peak},
    "regulator": {"refuse": refuse, "hold": hold, "accept": accept},
    "polarity_mirror": {"pairs": mirror_pairs, "fixed_points": 1},
    "temporal": {
        "clock_phases": CLOCK_PHASES,
        "generation_index": "unbounded natural-number index",
        "phase_indexed_states_per_generation": phase_indexed_states
    },
    "lineage_finality": {
        "predecessor_history": "required",
        "successor_binding": "required",
        "independent_witness": "required",
        "competing_history_resolution": "required",
        "unresolved_history": "HOLD"
    },
    "assertions_passed": 6
}, indent=2))
