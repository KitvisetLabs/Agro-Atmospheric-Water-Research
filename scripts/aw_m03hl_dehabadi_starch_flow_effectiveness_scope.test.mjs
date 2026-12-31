import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03hl_dehabadi_starch_flow_effectiveness_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1021/acssuschemeng.6b01296");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_low_flow_latent*(1-d.reported_low_speed_reduction_pct/100),d.conditional_high_flow_latent);near(d.flow_l_min[1]*d.conditional_high_flow_latent/(d.flow_l_min[0]*d.synthetic_low_flow_latent),d.conditional_moisture_transfer_ratio);assert.ok(d.conditional_high_flow_latent<d.synthetic_low_flow_latent);assert.ok(d.reported_high_speed_diff_under_pct<d.reported_low_speed_reduction_pct);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
