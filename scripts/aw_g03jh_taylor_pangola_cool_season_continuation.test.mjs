import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03jh_taylor_pangola_cool_season_continuation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1080/00288233.1976.10420978");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.new_cool_season_kgDM_ha+d.prior_warm_season_kgDM_ha,d.printed_annual_total);near(d.new_cool_season_kgDM_ha/d.printed_annual_total,3932/10823);assert.equal(d.cool_supplementary_water,false);assert.equal(d.cool_plots,4);assert.equal(d.irrigation_volume,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
