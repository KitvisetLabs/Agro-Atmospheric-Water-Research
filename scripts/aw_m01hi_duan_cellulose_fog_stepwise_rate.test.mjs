import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01hi_duan_cellulose_fog_stepwise_rate.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01HI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S1383586626025529");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++)near(d.rates_g_cm2_h[i]*10,d.conditional_rates_kg_m2_h[i]);for(let i=0;i<2;i++)near(d.rates_g_cm2_h[i+1]/d.rates_g_cm2_h[i]-1,d.step_fraction[i]);near((1+d.step_fraction[0])*(1+d.step_fraction[1])-1,d.combined_fraction);assert.ok(d.combined_fraction>d.step_fraction[0]+d.step_fraction[1]);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
