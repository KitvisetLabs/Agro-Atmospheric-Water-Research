import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02hm_elsarrag_cooling_capacity_not_wall_energy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.rexresearch.com/AirWellsLibrary/1Articles/ElserragXptlInvstgnWatRecovAtm.pdf#page=5");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++)near(d.reported_l_h_per_kw[i]*d.cooling_kw,d.computed_unit_l_h[i]);near(d.reported_l_day_per_kw*d.cooling_kw,d.conditional_l_day);near(d.conditional_l_day/d.reported_unit_l_h[1],d.conditional_hours_at_range[0]);near(d.conditional_l_day/d.reported_unit_l_h[0],d.conditional_hours_at_range[1]);assert.ok(d.conditional_hours_at_range[1]>24);near(d.separate_solar_evaporation_l_min_m2*60,d.conditional_solar_evap_l_h_m2);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
