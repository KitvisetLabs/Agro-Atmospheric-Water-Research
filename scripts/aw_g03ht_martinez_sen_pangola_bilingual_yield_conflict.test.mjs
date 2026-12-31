import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ht_martinez_sen_pangola_bilingual_yield_conflict.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://static1.squarespace.com/static/5bb88ab5aadd347e10f9c704/t/5bcf0eb871c10b8fc62b8833/1540296387206/CFCS_1970_Vol.%2B8%2BSanto%2BDomingo%2C%2BDominican%2BRepublic.pdf#page=38");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.dm_t_ha[1]/d.fresh_t_ha_es[1],d.conditional_dm_fraction_at20[0]);near(d.dm_t_ha[1]/d.fresh_t_ha_en[1],d.conditional_dm_fraction_at20[1]);for(let i=0;i<2;i++){near(d.dm_t_ha[i]*d.reported_cp_pct[i]/100,d.conditional_cp_product_t_ha[i]);near(d.reported_cp_production_t_ha[i]-d.conditional_cp_product_t_ha[i],d.conditional_cp_residual_t_ha[i]);}assert.ok(d.fresh_t_ha_es[1]!==d.fresh_t_ha_en[1]);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
