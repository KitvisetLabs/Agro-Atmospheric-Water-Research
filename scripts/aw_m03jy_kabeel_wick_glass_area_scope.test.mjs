import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03jy_kabeel_wick_glass_area_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.eemj.icpm.tuiasi.ro/pdfs/vol14/no10/12_57_kabeel_12.pdf#page=1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.max_l_glass_m2_d*d.stipulated_glass_m2,2.8);near(d.max_l_glass_m2_d*d.stipulated_glass_m2*d.stipulated_qualified_fraction,1.4)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
