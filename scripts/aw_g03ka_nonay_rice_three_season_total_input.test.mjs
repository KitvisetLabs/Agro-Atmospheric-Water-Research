import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ka_nonay_rice_three_season_total_input.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.34044/j.anres.2025.59.3.11");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(1-d.awd_m3_ha[0]/d.cf_m3_ha[0],.2097902097902098);near(1-d.awd_m3_ha[1]/d.cf_m3_ha[1],.1916376306620209);near(1-d.awd_m3_ha[2]/d.cf_m3_ha[2],.16882183908045978);assert.equal(d.cf_m3_ha.reduce((s,v,i)=>s+v-d.awd_m3_ha[i],0),3900);assert.equal(d.actual_awg_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
