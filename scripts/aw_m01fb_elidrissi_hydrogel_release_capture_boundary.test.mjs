import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fb_elidrissi_hydrogel_release_capture_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.cej.2025.171587");});
test('source-scope arithmetic and controls',()=>{for(let i=0;i<2;i++)near(d.study_uptake_g_g[i]*d.reported_solar_release_fraction_approx,d.conditional_released_g_g[i]);near(d.study_uptake_g_g[1]/d.study_uptake_g_g[0],d.conditional_uptake_ratio);near(d.conditional_released_g_g[1]*d.synthetic_dry_sorbent_mass_kg*d.synthetic_collection_fraction,d.synthetic_condensate_kg);assert.equal(d.actual_condensate_mass,null);assert.equal(d.actual_daily_cycle_count,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
