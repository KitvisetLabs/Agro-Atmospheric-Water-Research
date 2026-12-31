import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ho_shah_condensate_pv_opportunity.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.3390/su152115431");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.model_peak_l_h/d.source_measured_l_h-1,.12);near(d.house_l_day/d.pv_water_l_per_kw_2h,7.5);assert.ok(d.model_daily_l<24*d.source_measured_l_h);assert.ok(d.setup_rating_kw!==d.discussion_rating_kw);assert.equal(d.actual_marginal_wall_kwh,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
