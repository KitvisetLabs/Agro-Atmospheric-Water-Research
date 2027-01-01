import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03il_lu_foamed_hydrogel_release_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03IL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.enconman.2026.122184");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(100*d.released_g_g/d.initial_uptake_g_g,d.conditional_release_pct);near(d.conditional_release_pct-d.reported_release_pct,d.residual_pp);near((d.aux_kwh+d.solar_kwh)/d.water_l,d.total_sec);near(d.aux_kwh/d.water_l,d.aux_sec);assert.equal(d.qualified_cost,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
