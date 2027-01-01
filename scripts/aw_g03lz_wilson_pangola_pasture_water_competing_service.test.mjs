import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03lz_wilson_pangola_pasture_water_competing_service.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1017/S0021859600010224");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{d.wet_dry_total_lb_cow_day.forEach((v,i)=>near(v,d.wet_dry_freewater_lb_cow_day[i]+d.wet_dry_feedwater_lb_cow_day[i]));near(d.relative_increase_total,d.wet_dry_total_lb_cow_day[1]/d.wet_dry_total_lb_cow_day[0]-1);d.free_share.forEach((v,i)=>near(v,d.wet_dry_freewater_lb_cow_day[i]/d.wet_dry_total_lb_cow_day[i]));near(d.relative_freewater,d.wet_dry_freewater_lb_cow_day[1]/d.wet_dry_freewater_lb_cow_day[0]);assert.equal(d.actual_crop_irrigation_l,null);assert.equal(d.actual_livestock_service_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
