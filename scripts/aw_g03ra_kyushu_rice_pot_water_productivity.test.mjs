import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ra_kyushu_rice_pot_water_productivity.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://api.lib.kyushu-u.ac.jp/opac_download_md/1790499/Improving%20the%20water%20productivity%20of%20paddy%20rice%20%28Oryza%20sativa%20L.%29%20cultivation%20through%20water%20saving%20irrigation%20treatments.pdf");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.awd4_water_reduction_pct,(d.sii_water_g-d.awd4_water_g)/d.sii_water_g*100);near(d.awd4_yield_increase_pct,(d.awd4_grain_g/d.sii_grain_g-1)*100);near(d.awd4_wp_gain_pct,(d.awd4_grain_g/d.awd4_water_g/(d.sii_grain_g/d.sii_water_g)-1)*100);near(d.sdc_water_reduction_pct,(d.sii_water_g-d.sdc_water_g)/d.sii_water_g*100);near(d.sdc_yield_change_pct,(d.sdc_grain_g/d.sii_grain_g-1)*100);assert.equal(d.field_extrapolation,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
