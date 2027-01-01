import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ns_paul_brri_rice_saving_denominators.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03NS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.banglajol.info/index.php/BRJ/article/view/20899/14370#page=4");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near((d.dry2010_control_irrigation_mm-d.dry2010_awd_irrigation_mm)/d.dry2010_control_irrigation_mm*100,d.dry2010_irrigation_saving_pct);near((d.dry2010_control_total_mm-d.dry2010_awd_total_mm)/d.dry2010_control_total_mm*100,d.dry2010_total_saving_pct);near((d.dry2011_control_irrigation_mm-d.dry2011_awd_irrigation_mm)/d.dry2011_control_irrigation_mm*100,d.dry2011_irrigation_saving_pct);near((d.dry2011_control_total_mm-d.dry2011_awd_total_mm)/d.dry2011_control_total_mm*100,d.dry2011_total_saving_pct);near(d.dry2010_awd_grain_kg_ha/d.dry2010_awd_total_mm,d.dry2010_awd_recomputed_wp);assert.ok(Math.abs(d.dry2010_awd_recomputed_wp-d.dry2010_awd_reported_wp)>.2);assert.equal(d.actual_local_demand,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
