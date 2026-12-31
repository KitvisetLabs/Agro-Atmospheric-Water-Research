import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02gf_condensate_no_tariff_baseline.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.33448/rsd-v10i16.23372");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_m3_month/d.units,22.318);near(d.reported_m3_month/d.refrigeration_ton_total,223.18/310.5);assert.equal(d.utility_purchase_baseline,false);assert.equal(d.measurement_minutes,2);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
