import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04kw_bahregan_hvac_aggregate_quality_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04KW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tandfonline.com/doi/abs/10.1080/00207233.2026.2614646");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.source_period_days*d.source_mean_aggregate_l_day,d.conditional_period_l);assert.equal(d.source_units_count,null);assert.equal(d.source_microbiological_results,null);assert.equal(d.actual_period_metered_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
