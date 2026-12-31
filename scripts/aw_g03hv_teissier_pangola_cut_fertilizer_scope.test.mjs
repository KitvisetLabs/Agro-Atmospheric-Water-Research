import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03hv_teissier_pangola_cut_fertilizer_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://static1.squarespace.com/static/5bb88ab5aadd347e10f9c704/t/5bcf0eb871c10b8fc62b8833/1540296387206/CFCS_1970_Vol.%2B8%2BSanto%2BDomingo%2BDominican%2BRepublic.pdf#page=36");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.reported_fertilizer_kg_ha_year/d.reported_applications,d.conditional_kg_ha_application);near(52/d.reported_best_cut_weeks,d.conditional_cut_intervals_per_52week);assert.ok(d.conditional_cut_intervals_per_52week!==d.reported_applications);assert.ok(d.cut_weeks.includes(d.reported_best_cut_weeks));});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
