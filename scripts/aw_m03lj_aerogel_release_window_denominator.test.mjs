import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03lj_aerogel_release_window_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03LJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US12070734B2/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.release12_g_g+d.retention12_g_g,d.uptake12_g_g);near(d.release12_g_g/d.h12,d.early_release_rate_g_g_h);near((d.release72_g_g-d.release12_g_g)/(d.h72-d.h12),d.conditional_later_rate_g_g_h);assert.ok(d.conditional_later_rate_g_g_h<d.early_release_rate_g_g_h);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
