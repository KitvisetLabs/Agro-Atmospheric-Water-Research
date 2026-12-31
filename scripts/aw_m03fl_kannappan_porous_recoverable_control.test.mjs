import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fl_kannappan_porous_recoverable_control.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03FL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.rineng.2026.113878");});
test('source arithmetic and negative controls',()=>{near(1-d.rates_g_h[1]/d.rates_g_h[0],d.drops[0]);near(1-d.rates_g_h[2]/d.rates_g_h[0],d.drops[1]);near((d.power_W/1000)/(d.rates_g_h[0]/1000),d.sec_kWh_L);near(d.components_INR[0]+d.components_INR[1],d.partial_INR);assert.equal(d.causal_isolation,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
