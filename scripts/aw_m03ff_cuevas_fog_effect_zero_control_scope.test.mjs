import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ff_cuevas_fog_effect_zero_control_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03FF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.4067/s0717-92002025000300285");});
test('source-scope arithmetic and controls',()=>{near(d.months*d.species,d.nominal_opportunities);near((d.positive_irrigation+d.negative_irrigation)/d.nominal_opportunities,d.conditional_effect_fraction[0]);near((d.positive_pruning+d.negative_pruning)/d.nominal_opportunities,d.conditional_effect_fraction[1]);assert.equal(d.synthetic_treatment_over_control[0],null);near(d.synthetic_treatment_mm[1]/d.synthetic_control_mm[1],2);assert.equal(d.actual_usable_increment_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
