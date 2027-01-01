import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03lh_sorbent_cycling_release_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03LH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US20250290300A1/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.fictional_dry_kg*d.uptake_ratio*d.release_efficiency,d.conditional_release_kg);near(d.conditional_release_kg*d.fictional_cycles,d.conditional_total_kg);assert.ok(d.conditional_release_kg<d.fictional_dry_kg*d.uptake_ratio);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
