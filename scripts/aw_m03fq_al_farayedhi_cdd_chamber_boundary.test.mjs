import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fq_al_farayedhi_cdd_chamber_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03FQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S0011916414002586");});
test('source arithmetic and negative controls',()=>{near(d.measured_kg_ton_CDD.reduce((s,x)=>s+x,0)/4,1.845);near(d.modeled_kg_ton_CDD.reduce((s,x)=>s+x,0)/4,1.945);near(d.source_average_pair[0]-1.845,.155);d.modeled_kg_ton_CDD.forEach((x,i)=>near(x-d.measured_kg_ton_CDD[i],[.08,.15,-.01,.18][i]));assert.equal(d.net_external_air_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
