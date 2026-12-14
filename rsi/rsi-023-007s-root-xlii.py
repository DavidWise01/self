#!/usr/bin/env python3
"""RSI-023 Root XLII — exact temporal-reconciliation census.

Verifies closed-form combinatorial counts. It does not individually enumerate
all 3**42 ternary vectors, run a live 360-tick clock, or validate the historical
RSI harness.
"""
from math import comb
import json

N = 42
CLOCK_PHASES = 360
population = 3 ** N
transition_counts = [3 * comb(N - 1, k) * 2**k for k in range(N)]
refuse = population - 2**N
hold = 2**N - 1
accept = 1
mirror_pairs = (population - 1) // 2
phase_indexed_states = population * CLOCK_PHASES

assert sum(transition_counts) == population
assert refuse + hold + accept == population
assert 2 * mirror_pairs + 1 == population
assert transition_counts[27] == max(transition_counts)
assert phase_indexed_states == population * CLOCK_PHASES
assert N == 41 + 1 and CLOCK_PHASES == 360

print(json.dumps({
    "root": "XLII",
    "coordinates": N,
    "population": population,
    "transition_counts": transition_counts,
    "maximum_transition_class": {"k": 27, "count": transition_counts[27]},
    "regulator": {"refuse": refuse, "hold": hold, "accept": accept},
    "polarity_mirror": {"pairs": mirror_pairs, "fixed_points": 1},
    "temporal": {
        "clock_phases": CLOCK_PHASES,
        "generation_index": "unbounded natural-number index",
        "phase_indexed_states_per_generation": phase_indexed_states
    },
    "assertions_passed": 6
}, indent=2))
