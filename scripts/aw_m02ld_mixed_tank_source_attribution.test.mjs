import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ld_mixed_tank_source_attribution.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US20130220906A1/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(d.opening+d.mains+d.awg+d.rain-d.closing,d.delivered);assert.equal(Math.max(0,d.delivered-d.opening-d.mains-d.rain),d.awg_attribution_min);assert.equal(Math.min(d.awg,d.delivered),d.awg_attribution_max);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
