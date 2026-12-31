import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03hy_paul_rice_salinity_yield_tradeoff.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://link.springer.com/article/10.1007/s44279-026-00804-z");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++)near(d.low_salinity_AWD_kg_m3[i]/d.low_salinity_CF_kg_m3[i]-1,d.conditional_gain[i]);near(1-d.medium_salinity_AWD_t_ha/d.medium_salinity_CF_t_ha,d.conditional_yield_loss);near(d.sites_per_region*d.regions,10);assert.ok(d.conditional_yield_loss>0);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
