import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02mm_basrah_runtime_day_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02MM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://iasj.rdd.edu.iq/journals/uploads/2025/01/02/90ad5a5fe029c3479641d83ce4ac6551.pdf");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.mar7_hour_rows_ml.reduce((a,b)=>a+b,0),d.mar7_ml);near(d.aug18_l/d.aug18_h,d.conditional_aug_l_h);near(d.mar7_ml/1000/d.mar7_h,d.conditional_mar_l_h);assert.ok(d.aug18_h!==24);assert.equal(d.actual_wall_kwh,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
