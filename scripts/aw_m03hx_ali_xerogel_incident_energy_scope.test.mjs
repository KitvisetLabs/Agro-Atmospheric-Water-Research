import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03hx_ali_xerogel_incident_energy_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.seppur.2025.134765");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.uptake_g_g[1]/d.uptake_g_g[0],8);near(d.illumination_W_m2*d.desorption_h/1000,4.8);near(d.released_fraction*d.uptake_g_g[0],.272);near(d.released_fraction*d.uptake_g_g[1],2.176);assert.equal(d.wall_kWh,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
