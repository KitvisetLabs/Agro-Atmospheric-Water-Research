import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01jt_dhofar_seasonal_storage_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://cms.fogquest.org/projects/past-projects/sultanate-oman/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.monsoon_mean_l_m2_d*d.stipulated_season_days,1800);near(1800/d.stipulated_year_days,4.931506849315069);assert.equal((d.stipulated_year_days-d.stipulated_season_days)*4,1220)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
