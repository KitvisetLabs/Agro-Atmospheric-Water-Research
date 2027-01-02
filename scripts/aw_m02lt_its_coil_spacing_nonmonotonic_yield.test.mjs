import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02lt_its_coil_spacing_nonmonotonic_yield.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repository.its.ac.id/69332/");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++)near(d.volume_ml[i]/d.duration_h,d.rate_ml_h[i]);near(100*(d.volume_ml[1]/d.volume_ml[0]-1),d.best_vs_first_pct);near(100*(d.volume_ml[1]/d.volume_ml[2]-1),d.best_vs_third_pct);assert.equal(d.wall_kwh,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
