import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03oe_rahman_faridpur_as_water_source_interaction.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03OE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.banglajol.info/index.php/JESNR/article/download/22202/15281#page=2");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{d.source_grain_as_gw_mg_kg.csw.forEach((v,i)=>near((v-d.source_grain_as_gw_mg_kg.awd[i])/v*100,d.conditional_gw_pct[i]));d.source_grain_as_sw_mg_kg.csw.forEach((v,i)=>near((v-d.source_grain_as_sw_mg_kg.awd[i])/v*100,d.conditional_sw_pct[i]));assert.ok(d.conditional_sw_pct[1]<0);assert.equal(d.actual_awg_water_as,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
