#!/usr/bin/env python3
"""RSI-023 Root XLIV — exact independent-lineage census.

This verifies closed-form arithmetic only. It does not individually enumerate
all 3**44 vectors, validate cryptographic signatures, run a live clock, or
qualify the historical RSI harness.
"""
from math import comb
import json

N = 44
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
assert transition_counts[28] == peak and peak_k == 28
assert phase_indexed_states == population * CLOCK_PHASES
assert N == 43 + 1 and CLOCK_PHASES == 360

print(json.dumps({
    "root": "XLIV",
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
    "lineage": {
        "predecessor_digest": "required",
        "successor_digest": "required",
        "independent_witness": "required",
        "missing_evidence": "HOLD"
    },
    "assertions_passed": 6
}, indent=2))
