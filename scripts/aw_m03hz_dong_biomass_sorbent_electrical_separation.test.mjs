import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03hz_dong_biomass_sorbent_electrical_separation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.cej.2026.184570");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.LiCl_mass_pct[0]-d.LiCl_mass_pct[1],31.41);near(d.voltage_mV*d.current_mA/1000000,.0009425);assert.equal(d.measured_simultaneously,false);assert.equal(d.actual_electrical_power_W,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
