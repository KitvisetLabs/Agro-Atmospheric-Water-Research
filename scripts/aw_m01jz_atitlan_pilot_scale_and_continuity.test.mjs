import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01jz_atitlan_pilot_scale_and_continuity.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/projects/past-projects/guatemala-lake-atitlan");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.collector_site_altitude_m[0]-d.lake_altitude_m,d.conditional_site_elevation_above_lake_m[0]);near(d.collector_site_altitude_m[1]-d.lake_altitude_m,d.conditional_site_elevation_above_lake_m[1]);near(d.large_collectors_explicitly_removed_2005/d.large_demonstrators_installed,d.conditional_large_removed_share_of_two);assert.equal(d.actual_fog_only_volume_l,null);assert.equal(d.actual_surviving_installation_count,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
