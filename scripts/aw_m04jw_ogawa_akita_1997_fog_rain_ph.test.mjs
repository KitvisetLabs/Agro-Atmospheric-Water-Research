import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04jw_ogawa_akita_1997_fog_rain_ph.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04JW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.jstage.jst.go.jp/article/ijsmer1993/7/2/7_2_282/_pdf#page=4");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{d.rain_mean_ph.forEach((v,i)=>near(10**(v-d.fog_mean_ph),d.conditional_activity_ratio[i]));assert.ok(d.min_ph[0]<d.fog_mean_ph);assert.equal(d.actual_acidity_load,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
