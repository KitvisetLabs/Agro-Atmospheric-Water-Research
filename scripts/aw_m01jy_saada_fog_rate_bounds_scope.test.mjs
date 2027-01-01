import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01jy_saada_fog_rate_bounds_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/projects/past-projects/yemen-saada-governorate");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(d.low_sites+d.middle_sites+d.peak_sites,d.sites);near((d.middle_sites*d.middle_range_l_m2_day[0]+d.peak_sites*d.peak_rate_l_m2_day)/d.sites,d.conditional_unweighted_site_mean_bounds_l_m2_day[0]);near((d.low_sites*d.low_rate_upper_strict_l_m2_day+d.middle_sites*d.middle_range_l_m2_day[1]+d.peak_sites*d.peak_rate_l_m2_day)/d.sites,d.conditional_unweighted_site_mean_bounds_l_m2_day[1]);assert.equal(d.upper_open,true);assert.equal(d.actual_site_mean,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
