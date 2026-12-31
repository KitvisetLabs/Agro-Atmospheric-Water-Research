import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gn_pangola_regrowth_total_n_response_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://li01.tci-thaijo.org/index.php/joacmu/article/download/245733/167983#page=4");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{d.first_cut_kg_dm_rai.forEach((v,i)=>{near(v+d.regrowth_cuts*d.regrowth_mean_kg_dm_rai[i],d.recomputed_total[i]);near(d.reported_total_kg_dm_rai[i]-d.recomputed_total[i],d.reported_minus_recomputed[i]);});near((d.reported_total_kg_dm_rai[1]-d.reported_total_kg_dm_rai[0])/(d.n_rates_kg_rai[1]-d.n_rates_kg_rai[0]),d.incremental_kg_dm_per_kg_n);assert.equal(d.actual_irrigation_l,null);assert.equal(d.actual_water_productivity,null);assert.equal(d.actual_marginal_awg_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
