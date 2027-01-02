import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qh_salvador_pangola_runtime_not_metered_volume.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://oldri.ues.edu.sv/id/eprint/23345/1/13100728.pdf");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.irrigation_event_h/d.interval_days,d.conditional_average_runtime_h_day);near(d.harvest_interval_days/d.interval_days,d.conditional_schedule_ratio);assert.equal(d.separate_study,true);assert.equal(d.actual_events,null);assert.equal(d.actual_volume,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
