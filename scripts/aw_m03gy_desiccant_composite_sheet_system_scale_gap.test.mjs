import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gy_desiccant_composite_sheet_system_scale_gap.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.energy.2017.09.090");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_sheet_kg*d.sheet_adsorption_factor[0],d.synthetic_new_sheet_kg[0]);near(d.synthetic_sheet_kg*d.sheet_adsorption_factor[1],d.synthetic_new_sheet_kg[1]);near(d.synthetic_sheet_kg*d.system_moisture_removal_factor,d.synthetic_system_removal_kg);near(d.system_moisture_removal_factor/d.sheet_adsorption_factor[1],d.conditional_system_sheet_factor_ratio[0]);near(d.system_moisture_removal_factor/d.sheet_adsorption_factor[0],d.conditional_system_sheet_factor_ratio[1]);assert.equal(d.actual_condensed_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
