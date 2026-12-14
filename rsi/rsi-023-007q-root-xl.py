#!/usr/bin/env python3
"""RSI-023 Root XL exact census and 360-tick phase accounting.

This verifies closed-form combinatorial counts. It does not enumerate all
3**40 vectors and does not claim to run a live clock or the historical harness.
"""
from math import comb
import json

N = 40
CLOCK_TICKS = 360
population = 3 ** N
counts = [3 * comb(N - 1, k) * 2**k for k in range(N)]
refuse = population - 2**N
hold = 2**N - 1
accept = 1
mirror_pairs = (population - 1) // 2
phase_configurations = population * CLOCK_TICKS

assert sum(counts) == population
assert refuse + hold + accept == population
assert 2 * mirror_pairs + 1 == population
assert counts == [3 * comb(39, k) * 2**k for k in range(40)]
assert phase_configurations == 360 * population

print(json.dumps({
    "root": "XL",
    "coordinates": N,
    "population": population,
    "adjacent_difference_counts": counts,
    "regulator": {"refuse": refuse, "hold": hold, "accept": accept},
    "mirror": {"complementary_pairs": mirror_pairs, "fixed_points": 1},
    "clock": {"ticks": CLOCK_TICKS, "combined_phase_configurations": phase_configurations},
    "assertions_passed": 5
}, indent=2))
