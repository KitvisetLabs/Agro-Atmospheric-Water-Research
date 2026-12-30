import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m04bt_zhong_saturation_leakage_gate.json',import.meta.url),'utf8'));
test('AW-M04BT derived scope',()=>{assert.equal(d.prolonged_saturated_leakage_reported&&d.normal_condensate_inorganic_screen_reported,true);});
test('AW-M04BT distinct endpoint',()=>{assert.equal(d.leakage_fraction,null);});
test('AW-M04BT unresolved endpoint',()=>{assert.equal(d.microbial_challenge,null);assert.equal(d.accepted,null);});
