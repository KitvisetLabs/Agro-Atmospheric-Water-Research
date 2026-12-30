# AW-M03CM: MOF characteristic time is not adsorption completion
Research owner: Kanutsanan Pongpanna; status IN_PROGRESS, 2026-12-30.

## Source and scope
Antonio Fotia, Roberto Di Pietro, Roberta De Salvo, Davide La Rosa, Vincenza Brancato, Elpida Piperopoulos & Valeria Palomba (2026), [primary source](https://doi.org/10.3390/en19184302). Primary MDPI https://www.mdpi.com/1996-1073/19/18/4302, Eq4 and §5.2, open access; facts and independent arithmetic.

First-order fitted tau denotes 63.2% uptake; at 1.6 tau fraction79.81%, exact 80% at1.60944 tau. Assuming both legs equal, 11/22min tau imply35.2/70.4min combined timing before real switching/condensation. Theoretical adsorbed-vapor amount excludes condenser recovery; not measured complete cycles or liquid.

## Method and handoff
Source register [JSON](aw_m03cm_fotia_characteristic_time_endpoint.json); run `node --test scripts/aw_m03cm_fotia_characteristic_time_endpoint.test.mjs`. Calculations and adverse controls are original, not local observations. Abhidhamma condition-specific method separates input, condition, inference and unknown, not scientific proof. No actual accepted water or approval.

Next: Measure actual two legs, transition time and collected usable liquid.
