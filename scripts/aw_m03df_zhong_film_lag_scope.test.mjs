import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m03df_zhong_film_lag_scope.json',import.meta.url),'utf8'));
test('AW-M03DF control 1',()=>{assert.ok(Math.abs(d.reported_lag_min[0]*(d.reference_thickness_mm/d.reported_film_thickness_mm[0])**2-d.conditional_normalized_lag_min[0])<1e-8);});
test('AW-M03DF control 2',()=>{assert.ok(Math.abs(d.conditional_D_cm2_s[1]/d.conditional_D_cm2_s[0]-d.conditional_D_ratio)<1e-8);assert.ok(d.conditional_D_ratio>70&&d.conditional_D_ratio<71);});
test('AW-M03DF control 3',()=>{assert.equal(d.actual_intrinsic_molecular_diffusion,null);assert.equal(d.actual_condensed_yield,null);assert.equal(d.accepted,null);});
