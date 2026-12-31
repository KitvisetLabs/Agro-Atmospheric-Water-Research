import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ij_chevallier_pangola_total_water_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03IJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://horizon.documentation.ird.fr/exl-doc/pleins_textes/pleins_textes_7/b_fdi_57-58/010023845.pdf#page=3");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.combined_water_mm_month*12*10,14400);near(d.crop_yield_t_dm_ha_year*1000/(d.combined_water_mm_month*12*10),25000/14400);near(d.c_stock[1]-d.c_stock[0],6);near(d.c_gain_crop-d.c_loss_prior,6);assert.equal(d.actual_irrigation_mm,null);assert.equal(d.actual_awg_increment,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
