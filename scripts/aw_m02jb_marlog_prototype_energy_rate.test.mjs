import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02jb_marlog_prototype_energy_rate.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://apc.aast.edu/ojs/index.php/MARLOG/article/view/MARLOG.2025.14.1.51");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.prototype_l_h*d.prototype_kwh_l,d.conditional_kw);near(d.prototype_l_h/d.comparison_l_h_max,d.ratio);near(d.example_usd_kwh*d.prototype_kwh_l,d.energy_only_usd_l);assert.equal(d.lcow,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
