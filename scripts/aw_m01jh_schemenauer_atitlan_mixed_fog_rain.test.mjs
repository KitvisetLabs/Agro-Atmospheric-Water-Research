import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01jh_schemenauer_atitlan_mixed_fog_rain.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/wp-content/uploads/2015/08/Guatemala_Interim_Report.pdf#page=5");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{const mean=a=>{const b=a.filter(v=>v!==null);return b.reduce((s,v)=>s+v,0)/b.length};near(mean(d.rey_monthly_l_m2_day),d.rey_unweighted_mean);near(mean(d.trampas_monthly_l_m2_day),d.trampas_nonmissing_mean);near(d.trampas_monthly_l_m2_day.reduce((s,v)=>s+(v??0),0)/7,d.trampas_zero_fill_mean);assert.ok(d.trampas_zero_fill_mean<d.trampas_nonmissing_mean);near(d.conditional_lfc_l_day,d.mixed_best_site_l_m2_day*d.hypothetical_lfc_m2);assert.equal(d.actual_fog_only_fraction,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
