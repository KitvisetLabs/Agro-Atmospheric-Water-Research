import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04lr_sudema_coliform_unit_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://periodicos.ufba.br/index.php/gesta/article/download/30779/20197/125134");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.condensate_month_l/(1000*d.baseline_month_m3)*100,d.conditional_percent);assert.ok(Math.abs(d.reported_percent-d.conditional_percent)<.1);assert.equal(d.printed_coliform_unit,'mg/L');assert.equal(d.validated_micro_count_units,null);assert.equal(d.actual_reuse,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
