import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fw_magrini_hvac_demand_interaction.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.3390/su9081309");});
test('source arithmetic and negative controls',()=>{near(d.modelled_design_m3_day/(d.reported_design_share_pct/100),d.conditional_nominal_m3_day);near(d.synthetic_original_demand*(1-d.reported_management_pct/100),d.synthetic_remaining_demand);near(d.synthetic_remaining_demand-d.synthetic_capture,d.synthetic_remaining_external);near(d.synthetic_capture/d.synthetic_remaining_demand,d.synthetic_capture_share_of_new_demand);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
