import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gd_gad_solar_fan_ancillary_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/S0960-1481(00)00112-9");});
test('source arithmetic and negative controls',()=>{near(d.source_recorded_L_m2_day*d.synthetic_area_m2,d.synthetic_gross_L_day);near(d.synthetic_gross_L_day*d.synthetic_qualified_fraction,d.synthetic_eligible_L_day);near(d.synthetic_cost_units_day/d.synthetic_gross_L_day,d.synthetic_gross_cost);near(d.synthetic_cost_units_day/d.synthetic_eligible_L_day,d.synthetic_eligible_cost);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
