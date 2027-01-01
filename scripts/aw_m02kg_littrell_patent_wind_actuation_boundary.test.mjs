import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02kg_littrell_patent_wind_actuation_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02KG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US4892570A/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.stated_wind_mph*.44704,d.converted_wind_m_s);assert.equal(d.synthetic_hour_classes_mph.filter(v=>v>=d.stated_wind_mph).length,d.conditional_actuation_candidates);assert.equal(d.actual_condensation_l,null);assert.equal(d.actual_wall_energy,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
