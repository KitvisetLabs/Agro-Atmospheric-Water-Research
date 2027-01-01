import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03mz_chang_pangola_erosion_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03MZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tlri.gov.tw/view.php?id=2071&print=Y&subtheme=&theme=livestock_research");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.soil_loss_heavy_kg_ha[0]+d.soil_loss_heavy_kg_ha[1],4400);near(d.soil_loss_control_kg_ha[0]+d.soil_loss_control_kg_ha[1],2370);near((4400-2370)*.16,324.8);assert.equal(d.reported_significant_differences,false)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
