import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fj_djafar_frost_humidity_proxy_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03FJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.18280/ijht.430121");});
test('source-scope arithmetic and controls',()=>{for(let i=0;i<3;i++){near(d.reported_condensate_mL[i]/d.reported_RH_percent[i],d.conditional_proxy_mL_per_RH_point[i]);near(d.conditional_proxy_mL_per_RH_point[i]*100,d.conditional_proxy_mL_per_RH_fraction[i]);}assert.ok(d.reported_evaporator_temp_C[2]<d.reported_evaporator_temp_C[1]&&d.reported_condensate_mL[2]>d.reported_condensate_mL[1]);assert.equal(d.actual_frost_melt_L,null);assert.equal(d.actual_equal_humidity_effect,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
