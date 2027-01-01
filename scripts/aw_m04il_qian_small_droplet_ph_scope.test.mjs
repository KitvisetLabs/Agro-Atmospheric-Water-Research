import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04il_qian_small_droplet_ph_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.2151/jmsj1965.70.2_711");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(10**(-d.reported_low_ph),d.conditional_h_activity);near(10**(d.reference_ph-d.reported_low_ph),d.conditional_activity_ratio);assert.ok(d.smallest_radius_um_max<d.small_droplet_radius_um_max);assert.equal(d.bulk_water_ph,null);assert.equal(d.qualified_tank,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
