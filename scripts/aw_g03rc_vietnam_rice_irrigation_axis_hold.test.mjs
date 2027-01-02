import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03rc_vietnam_rice_irrigation_axis_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://eng.vjas.vn/index.php/vjas/article/download/238/111/3005");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.conditional_saved_pct[0],(d.water_by_regime_m3_ha[0]-d.water_by_regime_m3_ha[1])/d.water_by_regime_m3_ha[0]*100);near(d.conditional_saved_pct[1],(d.water_by_regime_m3_ha[0]-d.water_by_regime_m3_ha[2])/d.water_by_regime_m3_ha[0]*100);near(d.w1n2_literal_row_wue,d.w1n2_grain_kg_ha/d.w1n2_printed_water_m3_ha);near(d.w1n2_regime_wue,d.w1n2_grain_kg_ha/d.w1n2_regime_prose_water_m3_ha);near(Math.round(d.w1n2_regime_wue*100)/100,d.w1n2_printed_wue);assert.ok(d.w1n2_literal_row_wue!==d.w1n2_printed_wue);assert.equal(d.raw_plot_ledger,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
