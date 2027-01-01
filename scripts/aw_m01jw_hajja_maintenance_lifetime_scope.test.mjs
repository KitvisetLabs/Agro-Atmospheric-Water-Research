import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01jw_hajja_maintenance_lifetime_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://cms.fogquest.org/projects/past-projects/yemen-hajjamabijan/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.best_sfc_l_m2_d*d.conditional_lfc_m2,180);near(d.installed_lfc_count*180,d.projected_l_day);near(d.paired_tank_l/d.estimated_pair_l_day,1000/360);assert.equal(d.report_2009_functioning,false)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
