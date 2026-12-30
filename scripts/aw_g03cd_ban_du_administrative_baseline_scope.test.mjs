import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_g03cd_ban_du_administrative_baseline_scope.json',import.meta.url),'utf8'));
test('AW-G03CD control 1',()=>{assert.equal(d.reported_ban_du_irrigated_rai+d.reported_si_sawang_irrigated_rai,d.reported_na_pho_irrigated_rai);});
test('AW-G03CD control 2',()=>{assert.ok(Math.abs(d.reported_ban_du_irrigated_rai/d.reported_na_pho_irrigated_rai-d.conditional_ban_du_share_of_listed_na_pho)<1e-8);assert.equal(d.actual_irrigated_share_of_ban_du,null);});
test('AW-G03CD control 3',()=>{assert.equal(d.actual_site_parcel,null);assert.equal(d.actual_water_right,null);assert.equal(d.actual_AWG_site_yield,null);assert.equal(d.actual_crop_demand,null);assert.equal(d.actual_accepted_LCOW,null);assert.equal(d.accepted,null);});
