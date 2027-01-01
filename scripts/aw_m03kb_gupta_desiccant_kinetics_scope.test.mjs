import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03kb_gupta_desiccant_kinetics_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03KB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.18297/etd/3087");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(d.adsorb_minutes_range[0]+d.desorb_minutes_range[0],4);assert.equal(d.adsorb_minutes_range[1]+d.desorb_minutes_range[1],10);near(60/10,6);near(60/4,15)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
