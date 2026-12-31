import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03hr_elwadood_bagy_cycle_recovery.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1021/acsami.4c02451");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.indoor_recovered_g_g/d.indoor_sorbed_g_g,2.03/2.74);near(d.outdoor_water_g/(d.dry_g*d.outdoor_sorbed_g_g),10.1/14.4);assert.ok(d.outdoor_water_g/(d.dry_g*d.outdoor_sorbed_g_g)>d.outdoor_printed_recovery);near(d.outdoor_water_g/d.dry_g,10.1/3);assert.equal(d.quality_accepted,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
