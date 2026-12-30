import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03bg_kutlu_energy_only_acceptance_crossover.json',import.meta.url),'utf8'));
test('AW-G03BG source scope',()=>{assert.ok(d.source.startsWith('https://'));assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-G03BG calculated boundaries',()=>{assert.ok(d.derived_gross_outdoor_USD_L<d.derived_gross_indoor_USD_L);assert.ok(d.derived_outdoor_accepted_USD_L>d.derived_gross_indoor_USD_L);assert.equal(d.actual_LCOW,null);});
test('AW-G03BG no acceptance promotion',()=>{assert.equal(d.accepted,null);});
