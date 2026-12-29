import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04au_indoor_doc_component_scope.json',import.meta.url),'utf8'));
test('component sums and display residual',()=>{const d=read();assert(Math.abs(d.office.carbonyl_fraction+d.office.vfa_fraction+d.office.unidentified_fraction-1)<1e-10);assert(Math.abs(d.home.carbonyl_fraction+d.home.vfa_fraction+d.home.unidentified_fraction-.99)<1e-10)});test('local measured analyte contrast',()=>{const d=read();assert(Math.abs(d.home.formaldehyde_mg_l/d.office.formaldehyde_mg_l-140/43)<1e-12);assert(d.home.ammonium_mg_l/d.office.ammonium_mg_l>8)});test('separate year median cannot assign paired concentration',()=>{const d=read();assert(d.actual_parallel_doc_total===null&&d.actual_accepted_l===null)});
