import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03je_li_waste_heat_bed_scale.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1021/acsenergylett.4c01061");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.predicted_l_kg_d*d.proposed_sorbent_g/1000,d.conditional_l_d);near(d.proposed_sorbent_g/d.prototype_sorbent_g,d.packing_mass_ratio);near(d.proposed_bed_l/d.prototype_bed_l,d.bed_volume_ratio);assert.ok(d.packing_mass_ratio>d.bed_volume_ratio);assert.equal(d.actual_day_delivery,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
