import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02mk_cusco_august_test_cost_modes.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02MK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repositorio.unsaac.edu.pe/server/api/core/bitstreams/db5a44d4-4294-46a2-8281-e8467f21675e/content");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near((d.test_l[0]+d.test_l[1])/(2*d.test_hours_each),d.test_mean_l_h);near(d.device_capex_pen+d.pv_capex_pen,d.conditional_total_capex_pen);near(d.source_model_pv_pen_l-d.source_model_grid_pen_l,.3);assert.equal(d.full_year_qualified_volume,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
