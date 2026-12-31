import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gb_pangola_cut_interval_demand_confound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://revistas.upr.edu/index.php/jaupr/article/download/10697/9021");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.dry_forage_lb_acre_year[1]/d.dry_forage_lb_acre_year[0],d.ratio);near(d.all_treatment_dry_lb_acre_year/d.all_treatment_green_lb_acre_year*100,d.ratio_of_means_dm_percent);assert.notEqual(d.ratio_of_means_dm_percent,d.reported_dm_percent);assert.equal(d.actual_irrigated_l,null);assert.equal(d.actual_awg_delivery,null);assert.equal(d.matched_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
