import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fy_shanghai_fog_ion_equivalent_balance_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S1352231011004146");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.ion_shares_percent.reduce((s,x)=>s+x,0),d.four_sum);near(100-d.four_sum,d.remaining);near(d.ion_shares_percent[0]+d.ion_shares_percent[1],d.selected_anions_share);near(d.ion_shares_percent[2]+d.ion_shares_percent[3],d.selected_cations_share);near(d.selected_cations_share-d.selected_anions_share,d.selected_difference_pp);assert.equal(d.actual_full_charge_balance,null);assert.equal(d.actual_qualified_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
