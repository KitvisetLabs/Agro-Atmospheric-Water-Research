import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02lr_ecoloblue_nameplate_energy_storage_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://d3pcsg2wjq9izr.cloudfront.net/files/80964/download/691920/EcoloBlue-CorporatePresentation-2017-M-NNp.pdf#page=15");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.rated_l_day*d.nameplate_kwh_l,d.conditional_kwh_day);near(24*d.storage_l/d.rated_l_day,d.conditional_hours_storage);assert.equal(d.actual_metered_kwh,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
