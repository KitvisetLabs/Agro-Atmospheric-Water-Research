import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ob_queensland_emerald_lucerne_not_pangola.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03OB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://era.dpi.qld.gov.au/id/eprint/10386/1/Annual%20Reports_QDPI_1970-1971.pdf#page=30");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near((d.lucerne_irrigation_inches+d.lucerne_rain_inches)*d.mm_per_inch,d.conditional_total_mm);near(d.conditional_total_mm*1600,d.conditional_lucerne_rai_l);assert.equal(d.pangola_irrigation_mm,null);assert.equal(d.pangola_yield_kg_ha,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
