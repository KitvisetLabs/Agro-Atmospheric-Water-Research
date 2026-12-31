import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ga_condensate_duty_clock.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://papers.asee-se.org/proceedings/ASEE2014/Papers2014/78.pdf");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.collected_L/d.observed_h,d.calendar_calculated_L_h);near(d.collected_L/(d.on_h+d.on_min/60),d.on_clock_quotient_L_h);assert.ok(Math.abs(d.on_clock_quotient_L_h-d.reported_running_L_h)>.06);near(d.calendar_calculated_L_h*168,d.weekly_extrapolated_L);assert.equal(d.actual_week_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
