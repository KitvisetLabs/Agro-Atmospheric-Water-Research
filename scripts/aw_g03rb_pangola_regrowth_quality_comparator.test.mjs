import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03rb_pangola_regrowth_quality_comparator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.animbiosci.org/upload/pdf/20-130.pdf");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.cp_relative_drop_pct,(d.cp_g_kg[0]-d.cp_g_kg[3])/d.cp_g_kg[0]*100);near(d.ndf_relative_increase_pct,(d.ndf_g_kg[3]-d.ndf_g_kg[0])/d.ndf_g_kg[0]*100);assert.equal(d.regrowth_days[3]-d.regrowth_days[0],42);assert.equal(d.water_meter_l,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
