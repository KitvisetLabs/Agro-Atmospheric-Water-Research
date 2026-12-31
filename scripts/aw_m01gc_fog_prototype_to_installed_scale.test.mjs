import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01gc_fog_prototype_to_installed_scale.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.darwinfoundation.org/en/news/stories/update-report-year-one-harvesting-water-isabela-galapagos/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.installed_collectors/d.candidate_sites,.25);near(d.prototype_vessel_L*d.large_area_m2/d.prototype_area_m2,d.reported_scaled_max_L_day);near(d.reported_month_daily_L*30,d.reported_month_total_L);assert.notEqual(d.reported_month_daily_L*31,d.reported_month_total_L);assert.equal(d.actual_full_scale_daily_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
