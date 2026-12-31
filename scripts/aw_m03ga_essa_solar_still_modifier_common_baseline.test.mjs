import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ga_essa_solar_still_modifier_common_baseline.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.seta.2020.100712");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++)near(d.synthetic_base_L*(1+d.source_productivity_improvement_pct[i]/100),d.synthetic_modified_L[i]);near((d.synthetic_modified_L[1]/d.synthetic_modified_L[0]-1)*100,d.conditional_gravel_vs_fin_gain_pct);assert.equal(d.actual_collected_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
