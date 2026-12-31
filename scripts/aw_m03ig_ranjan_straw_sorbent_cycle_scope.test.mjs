import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ig_ranjan_straw_sorbent_cycle_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03IG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.jece.2026.124423");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.cycle8_g_g/d.uptake_g_g_at95rh,d.retention_proxy);near(d.release_simulated_pct-d.release_sun_pct,d.release_gap_pp);assert.equal(d.tank_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
