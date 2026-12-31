import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fl_kumar_vermiculite_salvage_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1007/s13201-016-0406-3");});
test('source arithmetic and negative controls',()=>{near(d.printed_annual_capital+d.printed_maintenance-d.printed_annual_salvage,d.formula_annual);near(d.peak_ml_kg_day*365/1000,d.assumed_annual_L_kg);near(d.printed_annual/d.assumed_annual_L_kg,d.printed_ratio);near(d.formula_annual/d.assumed_annual_L_kg,d.formula_ratio);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
