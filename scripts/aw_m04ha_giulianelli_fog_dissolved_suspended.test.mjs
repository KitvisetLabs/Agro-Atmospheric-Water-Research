import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ha_giulianelli_fog_dissolved_suspended.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.atmosenv.2014.08.080");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(1-d.major_ion_fraction,.14);near(1-d.organic_solute_mass_fraction,.75);near(1-d.insoluble_carbon_fraction[0],.54);near(1-d.insoluble_carbon_fraction[1],.44);assert.equal(d.local_quality,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
