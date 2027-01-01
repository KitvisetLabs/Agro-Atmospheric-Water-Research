import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03kg_miyagawa_rice_supplemental_area_and_yield_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.11248/jsta.55.97");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++){near(d.si_m2[i]/d.survey_m2[i]*100,d.area_pct[i]);near((d.with_g_m2[i]-d.without_g_m2[i])*1.6,d.difference_kg_rai[i]);}assert.equal(d.significant.filter(Boolean).length,1);assert.equal(d.actual_water_l,null);assert.equal(d.actual_awg_increment,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
