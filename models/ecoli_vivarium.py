"""E. coli swimming, growth and division as a Vivarium composite (vivarium-core 0.0.8 API).

Three processes share one cell state, each on its own time step:
  Motility (dt = 0.02 s): run-and-tumble switching with exponentially distributed run and tumble durations,
      means 0.86 s and 0.14 s, run speed 14.2 um/s, and turn angles between runs drawn from a normal
      distribution of 68 +/- 36 degrees (Berg HC, Brown DA. Chemotaxis in Escherichia coli analysed by
      three-dimensional tracking. Nature 239:500-504 (1972), wild-type AW405).
  Growth (dt = 1 s): exponential elongation with a doubling time of 20 min, typical of E. coli in rich medium
      at 37 C (Amir A. Cell size regulation in bacteria. Phys Rev Lett 112:208102 (2014)).
  Division (dt = 1 s): the adder rule; a cell divides once it has added a fixed length since birth
      (Taheri-Araghi S, et al. Cell-size control and homeostasis in bacteria. Curr Biol 25:385-391 (2015)).
      The added length is set equal to the birth length, 2 um (teaching choice: a typical E. coli is about
      2 um long), so this cell divides at twice its birth length.
Motion is in a plane; a fixed seed makes the run reproducible.

Run:  python models/ecoli_vivarium.py OUT.json
"""
import json
import math
import sys

import numpy as np
from vivarium.core.experiment import Experiment
from vivarium.core.process import Process

RUN_MEAN_S, TUMBLE_MEAN_S, SPEED_UM_S = 0.86, 0.14, 14.2
TURN_MEAN_DEG, TURN_SD_DEG = 68.0, 36.0
DOUBLING_MIN, BIRTH_LENGTH_UM = 20.0, 2.0


class Motility(Process):
    name = "motility"
    defaults = {"time_step": 0.02, "seed": 7}

    def __init__(self, parameters=None):
        super().__init__(parameters)
        self.rng = np.random.default_rng(self.parameters["seed"])

    def ports_schema(self):
        set_ = {"_default": 0.0, "_updater": "set", "_emit": True}
        return {"motor": {"running": dict(set_, _default=1.0), "heading_deg": set_, "x_um": set_, "y_um": set_}}

    def next_update(self, timestep, states):
        m = states["motor"]
        running, heading = m["running"], m["heading_deg"]
        rate = 1 / RUN_MEAN_S if running else 1 / TUMBLE_MEAN_S
        if self.rng.random() < 1 - math.exp(-rate * timestep):  # switch state
            running = 0.0 if running else 1.0
            if running:  # a new run begins in a new direction
                turn = abs(self.rng.normal(TURN_MEAN_DEG, TURN_SD_DEG)) * self.rng.choice([-1, 1])
                heading = (heading + turn) % 360
        step = SPEED_UM_S * timestep if running else 0.0
        h = math.radians(heading)
        return {"motor": {"running": running, "heading_deg": heading,
                          "x_um": m["x_um"] + step * math.cos(h), "y_um": m["y_um"] + step * math.sin(h)}}


class Growth(Process):
    name = "growth"
    defaults = {"time_step": 1.0}

    def ports_schema(self):
        return {"cell": {"length_um": {"_default": BIRTH_LENGTH_UM, "_updater": "set", "_emit": True}}}

    def next_update(self, timestep, states):
        rate = math.log(2) / (DOUBLING_MIN * 60)
        return {"cell": {"length_um": states["cell"]["length_um"] * math.exp(rate * timestep)}}


class AdderDivision(Process):
    name = "division"
    defaults = {"time_step": 1.0, "added_length_um": BIRTH_LENGTH_UM}

    def ports_schema(self):
        set_ = {"_updater": "set", "_emit": True}
        return {"cell": {"length_um": dict(set_, _default=BIRTH_LENGTH_UM), "birth_length_um": dict(set_, _default=BIRTH_LENGTH_UM),
                         "divisions": dict(set_, _default=0)}}

    def next_update(self, timestep, states):
        c = states["cell"]
        if c["length_um"] - c["birth_length_um"] >= self.parameters["added_length_um"]:
            half = c["length_um"] / 2  # follow one daughter
            return {"cell": {"length_um": half, "birth_length_um": half, "divisions": c["divisions"] + 1}}
        return {}


def durations(running, dt):
    """Lengths of uninterrupted runs and tumbles in a sampled 0/1 trace (first and last runs are cut off)."""
    runs, tumbles, k = [], [], 0
    while k < len(running):
        j = k
        while j < len(running) and running[j] == running[k]:
            j += 1
        (runs if running[k] else tumbles).append((j - k) * dt)
        k = j
    return runs[1:-1], tumbles


def run(total_s=1500.0, emit_s=0.02, motility_window_s=12.0, growth_every_s=5.0):
    processes = {"motility": Motility(), "growth": Growth(), "division": AdderDivision()}
    topology = {"motility": {"motor": ("motor",)}, "growth": {"cell": ("cell",)}, "division": {"cell": ("cell",)}}
    exp = Experiment({"processes": processes, "topology": topology, "emitter": {"type": "timeseries"}, "emit_step": emit_s})
    exp.update(total_s)
    ts = exp.emitter.get_timeseries()
    t = np.asarray(ts["time"], dtype=float)
    motor, cell = ts["motor"], ts["cell"]
    running = [int(v) for v in motor["running"]]
    runs, tumbles = durations(running, emit_s)
    divisions = cell["divisions"]
    div_index = next((i for i in range(1, len(divisions)) if divisions[i] > divisions[i - 1]), None)
    m = t <= motility_window_s + 1e-9
    g = np.isclose(np.mod(t, growth_every_s), 0) | np.isclose(np.mod(t, growth_every_s), growth_every_s)
    if div_index:  # keep the samples on either side of the division
        g[div_index - 1] = g[div_index] = True
    r3 = lambda arr, mask: [round(float(v), 3) for v, keep in zip(arr, mask) if keep]
    return {
        "model": "E. coli run-and-tumble motility, exponential growth and adder division (Vivarium composite)",
        "library": "vivarium-core 0.0.8",
        "units": {"time": "s", "length": "um", "heading": "degrees"},
        "parameters": {
            "run_mean_s": RUN_MEAN_S, "tumble_mean_s": TUMBLE_MEAN_S, "speed_um_s": SPEED_UM_S, "turn_mean_deg": TURN_MEAN_DEG, "turn_sd_deg": TURN_SD_DEG,
            "doubling_min": DOUBLING_MIN, "birth_length_um": BIRTH_LENGTH_UM, "added_length_um": BIRTH_LENGTH_UM,
            "sources": ["Berg & Brown 1972, Nature 239:500 (motility)", "Amir 2014, Phys Rev Lett 112:208102 (20 min doubling)",
                        "Taheri-Araghi et al. 2015, Curr Biol 25:385 (adder)"],
            "time_steps_s": {"motility": 0.02, "growth": 1.0, "division": 1.0}, "emit_step_s": emit_s, "seed": 7,
        },
        "summary": {
            "simulated_s": total_s, "runs_counted": len(runs), "mean_run_s": float(np.mean(runs)), "tumbles_counted": len(tumbles),
            "mean_tumble_s": float(np.mean(tumbles)), "mean_speed_um_s": float(np.sum(runs) * SPEED_UM_S / (np.sum(runs) + np.sum(tumbles))),
            "division_time_s": float(t[div_index]) if div_index else None,
            "length_before_division_um": float(cell["length_um"][div_index - 1]) if div_index else None,
        },
        "motility": {"t": r3(t, m), "running": [r for r, keep in zip(running, m) if keep], "heading_deg": r3(motor["heading_deg"], m),
                     "x_um": r3(motor["x_um"], m), "y_um": r3(motor["y_um"], m)},
        "growth": {"t": r3(t, g), "length_um": [round(float(v), 4) for v, keep in zip(cell["length_um"], g) if keep],
                   "divisions": [int(v) for v, keep in zip(divisions, g) if keep]},
    }


if __name__ == "__main__":
    out = run()
    with open(sys.argv[1] if len(sys.argv) > 1 else "ecoli.json", "w") as f:
        json.dump(out, f, separators=(",", ":"))
    print(json.dumps(out["summary"], indent=1))
