"""T4 infection of an E. coli culture, Tellurium (libRoadRunner) with an Antimony model.

Mass-action adsorption of free phage P to uninfected bacteria B with constant delta; infected cells pass
through n = 12 sequential stages (an Erlang-distributed latent period with mean L) and lyse, releasing a
burst of b phages. Uninfected cells grow at the chemostat dilution rate. Parameter values are the limiting
values at high growth rate reported by Nabergoj, Mrak and Podgornik (2018) for T4 on E. coli K-12 MG1655:
    delta = 0.5e-9 mL/min, L = 27 min, b = 89 PFU/cell, growth rate 0.98 per hour (fastest dilution rate).
Nabergoj D, Mrak P, Podgornik A. Effect of bacterial growth rate on bacteriophage population growth rate.
MicrobiologyOpen 7:e00558 (2018). doi:10.1002/mbo3.558
Initial densities (1e8 cells/mL, multiplicity of infection 0.01) are teaching choices, not from the paper.

Run:  python models/phage_infection.py OUT.json
"""
import json
import sys

import roadrunner
import tellurium as te

N = 12  # latent-period stages


def antimony():
    stages = "\n".join(f"  I{i} -> I{i + 1}; kL * I{i}" for i in range(1, N))
    init = "; ".join(f"I{i} = 0" for i in range(1, N + 1))
    return f"""
model t4
  B + P -> I1; delta * B * P          // adsorption and infection
{stages}
  I{N} -> ; kL * I{N}                  // lysis
  -> P; b * kL * I{N}                  // burst
  -> B; mu * B                         // host growth
  B = 1e8; P = 1e6; {init}
  delta = 0.5e-9; L = 27; b = 89; mu = 0.98 / 60
  kL := {N} / L
end
"""


def run(t_end=90.0, points=361):
    model = antimony()
    r = te.loada(model)
    res = r.simulate(0, t_end, points)
    names = res.colnames
    t = [float(x) for x in res["time"]]
    B = list(map(float, res["[B]"]))
    P = list(map(float, res["[P]"]))
    infected = [float(sum(row[names.index(f"[I{i}]")] for i in range(1, N + 1))) for row in res]
    p0 = P[0]
    adsorbed = [None] * len(t)
    # fraction of the initial phages adsorbed, valid before the first progeny appear
    for k, v in enumerate(P):
        adsorbed[k] = max(0.0, 1 - v / p0)
    first_rise = next((t[k] for k in range(1, len(P)) if P[k] > P[k - 1]), None)
    return {
        "model": "T4 infection: mass-action adsorption, Erlang latent period, burst release",
        "library": f"tellurium {te.__version__}, libroadrunner {roadrunner.__version__}",
        "antimony": model.strip(),
        "units": {"time": "min", "densities": "per mL"},
        "parameters": {
            "delta_mL_per_min": 0.5e-9, "latent_period_min": 27, "burst_size": 89, "growth_rate_per_h": 0.98, "stages": N,
            "B0_per_mL": 1e8, "P0_per_mL": 1e6,
            "source": "Nabergoj et al. 2018, MicrobiologyOpen 7:e00558, doi:10.1002/mbo3.558 (fast-growth limits); initial densities are teaching choices",
        },
        "summary": {
            "adsorbed_at_10_min": adsorbed[t.index(min(t, key=lambda x: abs(x - 10)))],
            "free_phage_min_time_min": first_rise,
            "free_phage_at_end_per_mL": P[-1],
            "fold_increase_free_phage": P[-1] / p0,
        },
        "series": {"t": t, "free_phage": P, "uninfected": B, "infected": infected},
    }


if __name__ == "__main__":
    out = run()
    with open(sys.argv[1] if len(sys.argv) > 1 else "phage.json", "w") as f:
        json.dump(out, f, separators=(",", ":"))
    print(json.dumps(out["summary"], indent=1))
