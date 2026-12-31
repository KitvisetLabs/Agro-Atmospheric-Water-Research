import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02hi_danley_condensate_duty_rate_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://papers.asee-se.org/proceedings/ASEE2014/Papers2014/78.pdf#page=4");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.tips*d.ml_tip/1000,d.computed_total_l);near(d.computed_total_l/d.calendar_h,d.computed_calendar_l_h);near(d.computed_total_l/(d.on_h+d.on_min/60),d.computed_on_l_h);near(d.reported_on_l_h*(d.on_h+d.on_min/60)-d.computed_total_l,d.rate_implied_l_residual);near(d.computed_calendar_l_h*168,d.conditional_week_l);assert.ok(d.reported_on_l_h!==d.computed_on_l_h);near(d.reported_calendar_uncertainty_abstract/d.reported_calendar_uncertainty_body,10);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
