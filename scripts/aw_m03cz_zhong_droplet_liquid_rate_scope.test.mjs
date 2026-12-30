import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m03cz_zhong_droplet_liquid_rate_scope.json',import.meta.url),'utf8'));
test('AW-M03CZ control 1',()=>{assert.ok(Math.abs(d.reported_apparent_uL_s[0]/d.reported_apparent_uL_s[1]-d.conditional_rate_ratio)<1e-8);});
test('AW-M03CZ control 2',()=>{assert.ok(d.reported_collapse_s.every((x,i)=>Math.abs(x*d.reported_apparent_uL_s[i]-d.conditional_volume_products_uL[i])<1e-8));assert.ok(Math.abs(d.conditional_volume_products_uL[0]-d.conditional_volume_products_uL[1])<.3);});
test('AW-M03CZ control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_droplet_volume_measured,null);assert.equal(d.actual_vapor_uptake_rate,null);});
