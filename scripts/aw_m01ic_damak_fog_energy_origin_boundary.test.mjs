import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ic_damak_fog_energy_origin_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01IC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1126/sciadv.aao5323");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.ion_power_w_approx/(d.mesh_width_m*d.mesh_height_m),d.ion_power_area_w_m2);near(d.ion_power_w_approx/1000/(d.output_g_h_lower/1e6),d.conditional_ion_only_kwh_m3_upper);assert.equal(d.net_air_volume,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
