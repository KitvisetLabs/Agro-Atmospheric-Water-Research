import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04ak_thai_condensate_concrete_scope.json',import.meta.url),'utf8'));
test('historical means',()=>{const d=read();assert(Math.abs((d.test_strength_kg_cm2/d.control_strength_kg_cm2-1)*100-1.37457)<1e-4);assert(d.age_days===7)});test('setting differences',()=>{const d=read();assert(d.control_set_min[0]-d.test_set_min[0]===13);assert(d.control_set_min[1]-d.test_set_min[1]===8);assert(d.test_set_min[1]-d.test_set_min[0]===129);assert(d.control_set_min[1]-d.control_set_min[0]===124)});test('no transfer',()=>{const d=read();assert(d.actual_kc_structural_acceptance===null);assert(d.actual_potable_acceptance===null)})
