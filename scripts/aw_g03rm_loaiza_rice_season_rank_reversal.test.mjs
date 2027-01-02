import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03rm_loaiza_rice_season_rank_reversal.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://cgspace.cgiar.org/server/api/core/bitstreams/64b690d6-9f70-46d5-9608-68331fb03f3a/content");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<4;i++)near(d.awd10_reduction_pct[i]-d.awd5_reduction_pct[i],d.difference_pp[i]);assert.equal(d.difference_pp.filter(x=>x<0).length,1);assert.equal(d.yield_penalty_season2_awd5_pct,11);assert.equal(d.local_irrigation_demand,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
