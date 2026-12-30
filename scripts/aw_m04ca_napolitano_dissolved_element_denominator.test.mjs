import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m04ca_napolitano_dissolved_element_denominator.json',import.meta.url),'utf8'));
test('AW-M04CA control 1',()=>{assert.equal(d.target_elements-d.quantified_elements,2);});
test('AW-M04CA control 2',()=>{assert.ok(d.water_basis_rho<0&&d.air_equivalent_rho>0&&d.water_basis_p>.05&&d.air_equivalent_p>.05);});
test('AW-M04CA control 3',()=>{assert.equal(d.unquantified_value,null);assert.equal(d.actual_total_potability,null);assert.equal(d.accepted,null);});
