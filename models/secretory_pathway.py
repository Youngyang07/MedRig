"""Secretory pathway kinetics, Tellurium (libRoadRunner) with an Antimony model.

First-order transport ER -> Golgi -> plasma membrane (PM) -> turnover, with the mean rate constants that
Hirschberg et al. (1998) fitted to time-lapse imaging of VSVG-GFP in COS cells after synchronous release
from the ER (shift from 40 to 32 C):
    k_ER  = 2.84 % per min  (ER export)
    k_G   = 3.03 % per min  (Golgi export)
    k_PM  = 0.25 % per min  (loss from PM-derived membranes)
Hirschberg K, et al. Kinetic analysis of secretory protein traffic and characterization of Golgi to plasma
membrane transport intermediates in living cells. J Cell Biol 143:1485-1503 (1998). doi:10.1083/jcb.143.6.1485
The same paper gives a mean post-Golgi carrier lifetime of 3.8 min, used by the app for carrier transit.

Run:  python models/secretory_pathway.py OUT.json
"""
import json
import math
import sys

import roadrunner
import tellurium as te

ANTIMONY = """
model secretory
  ER -> Golgi; kER * ER
  Golgi -> PM; kG * Golgi
  PM -> ; kPM * PM
  ER = 1; Golgi = 0; PM = 0       // fraction of the released cargo
  kER = 0.0284; kG = 0.0303; kPM = 0.0025   // per minute
end
"""


def run(t_end=120.0, points=241):
    r = te.loada(ANTIMONY)
    res = r.simulate(0, t_end, points)
    t = [float(x) for x in res["time"]]
    er, golgi, pm = (list(map(float, res[f"[{s}]"])) for s in ("ER", "Golgi", "PM"))
    k_er, k_g = r.kER, r.kG
    peak = math.log(k_g / k_er) / (k_g - k_er)  # analytic time of the Golgi maximum
    return {
        "model": "Secretory pathway: first-order ER -> Golgi -> plasma membrane transport",
        "library": f"tellurium {te.__version__}, libroadrunner {roadrunner.__version__}",
        "antimony": ANTIMONY.strip(),
        "units": {"time": "min", "amounts": "fraction of released cargo"},
        "parameters": {
            "kER_per_min": k_er, "kG_per_min": k_g, "kPM_per_min": r.kPM, "carrier_lifetime_min": 3.8,
            "source": "Hirschberg et al. 1998, J Cell Biol 143:1485, doi:10.1083/jcb.143.6.1485 (VSVG-GFP, COS cells)",
        },
        "summary": {
            "er_half_time_min": math.log(2) / k_er,
            "golgi_peak_time_min": peak,
            "golgi_peak_fraction": float(max(golgi)),
            "pm_at_end_fraction": pm[-1],
        },
        "series": {"t": t, "ER": er, "Golgi": golgi, "PM": pm},
    }


if __name__ == "__main__":
    out = run()
    with open(sys.argv[1] if len(sys.argv) > 1 else "secretory.json", "w") as f:
        json.dump(out, f, separators=(",", ":"))
    print(json.dumps(out["summary"], indent=1))
