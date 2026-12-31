import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gb_fathy_foldable_range_service_cost.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.renene.2020.07.020");});
test('source arithmetic and negative controls',()=>{near(d.measured_g_day[1]/d.measured_g_day[0],d.conditional_high_low_ratio);for(let i=0;i<2;i++){near(d.synthetic_cost_units_day/d.measured_g_day[i],d.synthetic_cost_per_g[i]);assert.equal(Math.min(d.measured_g_day[i],d.synthetic_demand_g),d.synthetic_served_g[i]);assert.equal(d.synthetic_demand_g-d.synthetic_served_g[i],d.synthetic_unserved_g[i]);}});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
