import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04bs_xu_lithium_screening_reference_scope.json',import.meta.url),'utf8'));
test('AW-M04BS source scope',()=>{assert.ok(d.source.startsWith('https://'));assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M04BS calculated boundaries',()=>{assert.ok(d.derived_ratios[0]>1&&d.derived_ratios[1]<1);assert.equal(d.regulatory_MCL,null);assert.equal(d.actual_potability,null);});
test('AW-M04BS no acceptance promotion',()=>{assert.equal(d.accepted,null);});
