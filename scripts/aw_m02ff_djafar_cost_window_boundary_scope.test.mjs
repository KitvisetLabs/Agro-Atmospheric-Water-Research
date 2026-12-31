import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ff_djafar_cost_window_boundary_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.18280/ijht.430121");});
test('source-scope arithmetic and controls',()=>{for(let i=0;i<3;i++){near(d.synthetic_energy_kWh_window[i]/d.source_yield_L_window[i],d.synthetic_SEC_kWh_L[i]);near(d.synthetic_energy_kWh_window[i]*d.synthetic_tariff_THB_kWh/(d.source_yield_L_window[i]*d.synthetic_accepted_fraction[i]),d.synthetic_cost_THB_qualified_L[i]);}assert.equal(d.actual_wall_energy_kWh,null);assert.equal(d.actual_LCOW,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
