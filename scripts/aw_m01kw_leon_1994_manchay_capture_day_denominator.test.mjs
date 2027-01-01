import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01kw_leon_1994_manchay_capture_day_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01KW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://fogquest.org/wp-content/uploads/2022/08/d-Leon-Proyecto-De-Investigation-Riego-No-Convencional-Peru_Lima-Peru.pdf#page=11");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){assert.equal(d.reported_capture_days[i]+d.reported_no_capture_days[i],d.reported_record_days[i]);near(d.reported_capture_days[i]/d.reported_record_days[i],d.conditional_capture_shares[i]);assert.equal(Math.round(100*d.conditional_capture_shares[i]),d.reported_rounded_percent[i]);}near(d.conditional_capture_shares[1]-d.conditional_capture_shares[0],7/150);assert.equal(d.actual_total_volume,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
