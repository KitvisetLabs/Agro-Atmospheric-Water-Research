import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03kk_sheng_aerogel_water_uptake_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03KK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S2949790625002708");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near((d.synthetic_wet_g-d.synthetic_dry_g)/d.synthetic_dry_g,d.conditional_dry_basis);near((d.synthetic_wet_g-d.synthetic_dry_g)/d.synthetic_wet_g,d.conditional_wet_basis);assert.ok(d.conditional_wet_basis<1&&d.reported_uptake_g_per_g>1&&d.reported_cumulative_g_per_g>1);assert.equal(d.raw_eq_visual_verified,false);assert.equal(d.actual_recovered_liquid_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
