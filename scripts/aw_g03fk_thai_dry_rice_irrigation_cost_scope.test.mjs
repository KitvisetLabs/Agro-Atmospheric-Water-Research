import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03fk_thai_dry_rice_irrigation_cost_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03FK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://li01.tci-thaijo.org/index.php/anres/article/download/259717/176827/1015608#page=8");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{assert.equal(d.irrigation_cost_USD_ha[0]-d.irrigation_cost_USD_ha[1],19);assert.equal(d.total_cost_USD_ha[1]-d.total_cost_USD_ha[0],144);assert.equal(d.reported_benefits_USD_ha[1]-(d.total_return_USD_ha[1]-d.total_cost_USD_ha[1]),1);assert.equal(d.actual_AWG_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
