import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03rk_tolima_rice_season_matched_wp.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://link.springer.com/article/10.1007/s00271-025-01025-w");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++){near(d.wp_awd_miri[i]/d.wp_cd[i],d.awd_miri_vs_cd[i]);near(d.wp_awd_miri[i]/d.wp_miri[i],d.awd_miri_vs_miri[i]);assert.ok(d.yield_p[i]>.05);}assert.equal(d.local_meter,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
