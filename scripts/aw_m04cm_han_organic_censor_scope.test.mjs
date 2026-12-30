import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m04cm_han_organic_censor_scope.json',import.meta.url),'utf8'));
test('AW-M04CM control 1',()=>{assert.equal(d.reported_TOC_relation,'strict_less_than');assert.equal(d.conditional_TOC_interval_mg_L[1],d.reported_TOC_upper_mg_L);});
test('AW-M04CM control 2',()=>{assert.equal(d.actual_TOC_numeric,null);assert.ok(d.reported_glycerol_vapor_FTIR_non_detect&&d.reported_glycerol_GCMS_non_detect);assert.equal(d.actual_detection_limits,null);});
test('AW-M04CM control 3',()=>{assert.equal(d.actual_microbial_status,null);assert.equal(d.actual_potability,null);assert.equal(d.accepted,null);});
