import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ha_castro_condensate_single_unit_projection_residual.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repositorio.ufc.br/bitstream/riufc/81429/3/2025_tcc_brfcastro.pdf");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.measured_l*d.source_days_month,d.computed_single_month_l);near(d.computed_single_month_l-d.source_single_month_l,d.single_residual_l);near(d.measured_l*d.source_rooms,d.computed_rooms_day_l);near(d.computed_rooms_day_l*d.source_days_month,d.computed_rooms_month_l);near(d.computed_rooms_month_l-d.source_conclusion_month_l,d.month_residual_conclusion_l);near(d.source_abstract_single_claim_l,d.computed_rooms_day_l);assert.equal(d.actual_multiroom_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
