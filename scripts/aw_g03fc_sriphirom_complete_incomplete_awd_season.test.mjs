import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03fc_sriphirom_complete_incomplete_awd_season.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03FC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.jclepro.2019.03.212");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_base_L*(1-d.incomplete_wet.irrigation_reduction_pct/100),d.synthetic_irrigation_L[0]);near(d.synthetic_base_L*(1-d.complete_dry.irrigation_reduction_pct/100),d.synthetic_irrigation_L[1]);assert.ok(d.incomplete_wet.irrigation_reduction_pct>d.complete_dry.irrigation_reduction_pct&&d.incomplete_wet.yield_change_pct<d.complete_dry.yield_change_pct);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
