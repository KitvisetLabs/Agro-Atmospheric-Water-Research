import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02hl_bryant_ahu_condensate_duty_projection.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://fileserver-az.core.ac.uk/download/pdf/79625453.pdf#page=8");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_l/d.days,d.conditional_l_day);near(d.reported_gal/d.days,d.conditional_gal_day);near(d.conditional_gal_day/d.cooling_ton,d.conditional_gal_day_ton);near(d.reported_factor_gal_day_ton*d.synthetic_tons*d.synthetic_days,d.projected_gal);near(d.reported_gal*d.us_gallon_l-d.reported_l,d.conditional_gallon_to_l_residual);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
