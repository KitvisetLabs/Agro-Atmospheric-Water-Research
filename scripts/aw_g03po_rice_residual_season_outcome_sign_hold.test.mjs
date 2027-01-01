import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03po_rice_residual_season_outcome_sign_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://saulibrary.edu.bd/sauj/jsau/v-1-n-1/v.1.n.1.a.1.pdf");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near((d.water_t2_grain_aman2005_g_core/d.control_grain_aman2005_g_core-1)*100,d.conditional_grain_pct);near((d.soil_t3_straw_aman2005_g_core/d.control_straw_aman2005_g_core-1)*100,d.conditional_straw_pct);near(Math.round(-d.conditional_straw_pct*10)/10,d.printed_soil_t3_straw_pct);assert.ok(d.conditional_straw_pct<0);assert.equal(d.source_sign_hold,true);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
