import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01lb_field_wind_pooled_ratio.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://cms.fogquest.org/wp-content/uploads/2023/07/i-Bresci-2001-Fog-collector-influence.pdf#page=3");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(d.counts.reduce((a,b)=>a+b),d.n);near(d.counts.reduce((a,b,i)=>a+b*d.ratios[i],0)/d.n,d.weighted);near(Math.round(d.weighted*100)/100,d.printed_pooled);assert.ok(d.weighted!==d.ratios.reduce((a,b)=>a+b)/3);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
