import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01kk_carter_falda_phase_area_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01KK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/wp-content/uploads/2022/07/Carter-Schemenauer-Streeter-Chile-Falda-Verde-La-Serena-Conf-2007-pp-4.pdf#page=3");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near((d.reported_after_l_day-d.reported_before_l_day)/(d.added_collectors*d.added_m2_each),d.conditional_increment_l_m2_day);near(d.reported_initial_collectors+d.added_collectors,d.conditional_phase_sum);assert.ok(d.conditional_phase_sum!==d.reported_intro_total_collectors);assert.equal(d.actual_matched_increment,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
