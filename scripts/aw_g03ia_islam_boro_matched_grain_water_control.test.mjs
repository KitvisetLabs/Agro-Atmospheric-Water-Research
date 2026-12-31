import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ia_islam_boro_matched_grain_water_control.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03IA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://iwaponline.com/wpt/article/20/5/1131/108117/Optimizing-water-footprints-and-yield");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){near(d.regime_yield_t_ha[i]/d.CF_yield_t_ha,d.conditional_yield_fraction[i]);near((1-d.reported_water_savings[i])/d.conditional_yield_fraction[i],d.conditional_equal_grain_water_ratio[i]);near(1/d.conditional_equal_grain_water_ratio[i]-1,d.conditional_productivity_gain[i]);}assert.ok(d.reported_water_savings[1]>d.reported_water_savings[0]);assert.ok(d.conditional_equal_grain_water_ratio[1]>d.conditional_equal_grain_water_ratio[0]);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
