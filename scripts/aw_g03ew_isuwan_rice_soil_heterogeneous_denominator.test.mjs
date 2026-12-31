import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ew_isuwan_rice_soil_heterogeneous_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03EW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.14456/sehs.2022.55");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++)near(d.synthetic_equal_baseline_L[i]*(1-d.reported_saving_pct[i]/100),d.synthetic_AWD_L[i]);near(d.reported_saving_pct.reduce((a,v)=>a+v,0)/3,d.conditional_equal_baseline_saving_pct);assert.notDeepEqual(d.reported_saving_pct,d.reported_WUE_improve_pct);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
