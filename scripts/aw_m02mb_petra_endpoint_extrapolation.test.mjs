import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02mb_petra_endpoint_extrapolation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02MB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repository.petra.ac.id/id/eprint/20474/1/Publikasi1_91021_8281.pdf");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++){const h=d.endpoint_ml.reduce((s,r)=>s+r[i],0)/3/1000*60/d.duration_min;near(h,d.group_hourly_l[i]);near(h*24,d.conditional_24h_l[i]);}assert.equal(d.conditional_24h_l[0],d.abstract_daily_l[0]);assert.ok(d.conditional_24h_l[1]!==d.abstract_daily_l[1]);assert.ok(d.conditional_24h_l[2]!==d.abstract_daily_l[2]);assert.equal(d.wall_kwh,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
