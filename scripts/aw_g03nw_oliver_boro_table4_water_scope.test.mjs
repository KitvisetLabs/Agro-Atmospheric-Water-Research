import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03nw_oliver_boro_table4_water_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03NW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ageconsearch.umn.edu/record/208321/files/4841-17616-1-PB.pdf#page=4");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near((d.t1_cm[0]+d.t1_cm[1])/2,d.means_cm[0]);near((d.t2_cm[0]+d.t2_cm[1])/2,d.means_cm[1]);near(d.means_cm[0]-d.means_cm[1],d.mean_saving_cm);near(d.mean_saving_cm*10*1600,d.conditional_rai_l);assert.ok(d.mean_saving_cm!==d.abstract_reported_saving_cm);d.grain_kg_ha.forEach((v,i)=>near(Math.round(v/d.means_cm[i]*100)/100,d.reported_wue_kg_ha_cm[i]));});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
