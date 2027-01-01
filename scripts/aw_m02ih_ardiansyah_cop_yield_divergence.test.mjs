import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ih_ardiansyah_cop_yield_divergence.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ijaetech.org/index.php/ijaetech/article/view/62");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.actual_l_day/24,d.actual_l_h);near(d.actual_cop_avg/d.design_cop,d.cop_ratio);near(d.actual_l_h/d.design_l_h,d.yield_ratio);assert.ok(d.cop_ratio>1&&d.yield_ratio<1);assert.equal(d.actual_wall_sec,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
