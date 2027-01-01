import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ho_cao_fog_chemistry_timescale_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.atmosenv.2025.121402");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.lab_duration_h[0]/d.fog_droplet_lifetime_h_approx,d.timing_ratio[0]);near(d.lab_duration_h[1]/d.fog_droplet_lifetime_h_approx,d.timing_ratio[1]);assert.ok(d.modeled_hms_decrease_pct_strict_upper<d.modeled_hcho_decrease_pct_approx);assert.equal(d.qualified_endpoint,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
