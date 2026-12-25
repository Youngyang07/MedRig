# MedRig simulation models

Python models whose output drives three Cell & Microbe Explorer simulations. The browser plays back the saved
output in `public/sim-data/`; it does not run these libraries itself.

| Model | Library | Output | Parameters from |
|---|---|---|---|
| `secretory_pathway.py`: first-order ER → Golgi → plasma membrane transport | Tellurium 2.2 (libRoadRunner 2.12), Antimony | `secretory.json` | Hirschberg et al. 1998, *J Cell Biol* 143:1485 |
| `phage_infection.py`: T4 adsorption, 12-stage latent period, burst, host growth | Tellurium 2.2 (libRoadRunner 2.12), Antimony | `phage.json` | Nabergoj et al. 2018, *MicrobiologyOpen* 7:e00558 |
| `ecoli_vivarium.py`: run-and-tumble motility, exponential growth, adder division | vivarium-core 0.0.8 | `ecoli.json` | Berg & Brown 1972, *Nature* 239:500; Amir 2014, *PRL* 112:208102; Taheri-Araghi et al. 2015, *Curr Biol* 25:385 |

Teaching choices that are not from the sources: starting densities in the phage model (1e8 cells/mL, MOI 0.01) and
the 2 µm birth length of the E. coli model.

Regenerate (each script writes one JSON file):

```bash
pip install tellurium            # Python 3.10+
python models/secretory_pathway.py public/sim-data/secretory.json
python models/phage_infection.py   public/sim-data/phage.json
# vivarium-core 0.0.8 needs Python 3.9 and pint 0.17
pip install "vivarium-core==0.0.8" "pint==0.17" "numpy<2"
python models/ecoli_vivarium.py    public/sim-data/ecoli.json
```

Checks on the saved run (seed 7): over 1,500 simulated seconds the Vivarium motility process gave a mean run of
0.88 s and a mean tumble of 0.15 s (inputs 0.86 s and 0.14 s), and the cell divided at 1202 s at 4.0 µm.
The animations map playback seconds onto model time as set in `src/lib/cell-models.ts` (`SIMULATIONS[...].model.segments`).
These are teaching models: they reproduce published average kinetics, not cell-to-cell variation or regulation.
