import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03na_chen_rice_water_confound_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03NA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1007/s42773-026-00602-2");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(1-(1-d.awd_water_reduction_pct[0]/100)*(1-d.nlb_under_awd_water_reduction_pct[0]/100),1-.8583*.9319);near(1-(1-d.awd_water_reduction_pct[1]/100)*(1-d.nlb_under_awd_water_reduction_pct[1]/100),1-.8444*.8763);assert.equal(d.replicates*d.treatments,12)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
