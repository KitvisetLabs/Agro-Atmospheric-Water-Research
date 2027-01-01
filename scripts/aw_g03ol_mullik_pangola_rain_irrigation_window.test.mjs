import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ol_mullik_pangola_rain_irrigation_window.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03OL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ojs.unud.ac.id/index.php/mip/article/download/1769/1078#page=2");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.approx_plot_ha*10000*d.prestudy_irrigation_mm,d.conditional_prestudy_irrigation_l);near(d.approx_plot_ha*10000*d.study_rain_mm,d.conditional_rain_l);assert.equal(d.study_irrigation_additional_mm,0);assert.equal(d.actual_crop_et_l,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
