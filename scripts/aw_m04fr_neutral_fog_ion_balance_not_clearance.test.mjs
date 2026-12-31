import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fr_neutral_fog_ion_balance_not_clearance.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.3390/atmos13030497");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.nitrate_ueq_L*62/1000,62.1488);near((d.cations_ueq_L-d.anions_ueq_L)/(d.cations_ueq_L+d.anions_ueq_L)*100,3.642384105960265);near(d.sulfate_ueq_L/(d.sulfate_ueq_L+d.nitrate_ueq_L),.4197865296010743);assert.notEqual(Math.round(100*d.sulfate_ueq_L/(d.sulfate_ueq_L+d.nitrate_ueq_L)),Math.round(d.reported_mean_sulfate_acid_pct));});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
