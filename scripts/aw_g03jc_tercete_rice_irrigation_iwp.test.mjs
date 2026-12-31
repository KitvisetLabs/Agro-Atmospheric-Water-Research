import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03jc_tercete_rice_irrigation_iwp.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.3390/w18232973");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.CF_ML_ha-d.AR_ML_ha,2.4);near((d.CF_ML_ha-d.AR_ML_ha)*100,240);near(d.IWP_AR_t_ML/d.IWP_CF_t_ML,145/112);assert.ok(Math.abs((1-d.AR_ML_ha/d.CF_ML_ha)-d.reported_saving)<.001);assert.equal(d.AWG_delivery,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
