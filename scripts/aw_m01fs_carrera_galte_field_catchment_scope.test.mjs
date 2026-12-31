import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fs_carrera_galte_field_catchment_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.13031/trans.12368");});
test('source arithmetic and negative controls',()=>{near(d.reported_collector_L_m2_day[1]/d.reported_collector_L_m2_day[0],4);near(d.annual_ET_mm-d.annual_rain_mm,15.74);near(d.synthetic_demand_L*d.reported_modelled_demand_share_pct/100,d.synthetic_supply_L);near(d.synthetic_demand_L-d.synthetic_supply_L,950);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
