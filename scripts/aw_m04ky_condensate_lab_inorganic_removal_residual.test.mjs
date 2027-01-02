import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ky_condensate_lab_inorganic_removal_residual.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04KY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www3.ufrb.edu.br/index.php/recet/en/article/download/5368/3022/24260#page=1");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(100-d.nitrite_removal_percent,d.conditional_nitrite_residual_percent);near(100-d.ammoniacal_n_removal_percent,d.conditional_n_residual_percent);assert.equal(d.microbial_clearance,null);assert.equal(d.treated_crop_clearance,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
