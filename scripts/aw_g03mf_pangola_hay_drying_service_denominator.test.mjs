import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03mf_pangola_hay_drying_service_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03MF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://tapchivcn.vn/khcn/article/download/504/371/944#page=41");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.sun_hours/d.electric_hours,d.hour_ratio);near(d.sun_hours-d.electric_hours,d.hours_saved);near(d.methods*d.per_method_t*d.cuts*d.replicates,d.design_implied_fresh_t);assert.ok(d.design_implied_fresh_t!==d.reported_fresh_t);assert.equal(d.measured_water_removed_l,null);assert.equal(d.qualified_local_water_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
