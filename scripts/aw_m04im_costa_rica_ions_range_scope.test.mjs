import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04im_costa_rica_ions_range_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.revistas.una.ac.cr/index.php/uniciencia/article/view/3862");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.rain_max_ueq_l-d.rain_min_ueq_l,d.rain_range_width);near(d.fog_max_ueq_l-d.fog_min_ueq_l,d.fog_range_width);assert.equal(d.same_species_pair,null);assert.equal(d.total_ions,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
