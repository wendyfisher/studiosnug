# Noncanonical engine benchmark
Three engines: Ink/inkjs, SugarCube/Twee, Squiffy. No production deployment. Identical fixture only.
Start: both stats 50, cash 10000 cents, inventory 10, notebook locked.
N0: existing channel -> self -20%, cash -2000; independent channel -> self +20%, cash -1000, callback true. Merge N1.
N1: own design -> commercial -20%, revenue +3000, inventory -2; customer request -> commercial +20%, revenue +2000, inventory -1. Merge N2.
N2: unlock notebook, show callback only if set, calculate unit cost 1200 / 6 = 200 cents. Route to one of four separate ending labels. Fixture cut at 50 is not a production threshold.
Fairmath reference: positive v+floor((100-v)*p/100); negative v-floor(v*abs(p)/100). Rounding policy provisional; production design must decide near-boundary stalling.
Reference JS executed in the assistant's tool: 4 paths passed exact expected values; 20,301 stat/change pairs checked for boundedness and monotonicity. This is NOT an engine execution test.
Expected paths:
```json
[
  {
    "a": -20,
    "b": -20,
    "s": 40,
    "m": 40,
    "cash": 11000,
    "inventory": 8,
    "notebook": true,
    "callback": false,
    "ending": "Neighborhood Institution"
  },
  {
    "a": -20,
    "b": 20,
    "s": 40,
    "m": 60,
    "cash": 10000,
    "inventory": 9,
    "notebook": true,
    "callback": false,
    "ending": "Industry Insider"
  },
  {
    "a": 20,
    "b": -20,
    "s": 60,
    "m": 40,
    "cash": 12000,
    "inventory": 8,
    "notebook": true,
    "callback": true,
    "ending": "Independent Publican"
  },
  {
    "a": 20,
    "b": 20,
    "s": 60,
    "m": 60,
    "cash": 11000,
    "inventory": 9,
    "notebook": true,
    "callback": true,
    "ending": "Trailblazer"
  }
]
```
Engine source drafts: compile and run independently; verify all four paths, save/reload mid-branch, notebook persistence, calculator, no duplicate financial effects, callback, keyboard navigation, mobile layout, maintainability. Browser UI and interactive calculator integration not yet implemented. No engine result certified.
Local npm installation failed with EAI_AGAIN DNS/network error. Do not treat source as compiled or tested. Use a network-capable runner and pin versions before testing.
Sources: https://github.com/y-lohse/inkjs ; https://www.motoslave.net/sugarcube/2/docs/ ; https://squiffystory.com/cli/ ; https://squiffystory.com/syntax/
