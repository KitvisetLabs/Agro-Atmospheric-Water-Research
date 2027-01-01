import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03kb_esqueda_pangola_weed_baseline_confound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.15517/am.v18i1.5031");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.manual_t_dm_ha[0]/d.untreated_t_dm_ha[0],2.8953488372093026);near(d.manual_t_dm_ha[3]/d.untreated_t_dm_ha[3],2.051502145922747);assert.equal(d.methods_final_day-d.table_days[3],1);assert.equal(d.final_significant,false);assert.equal(d.water_applied_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
