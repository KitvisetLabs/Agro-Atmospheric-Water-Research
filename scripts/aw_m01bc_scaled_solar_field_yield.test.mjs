import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01bc_scaled_solar_field_yield.json',import.meta.url),'utf8'));
test('lab capacity environmental ratio',()=>{const d=read();assert(Math.abs(d.labUptake[1]/d.labUptake[0]-97/52)<1e-9);assert(d.labRH[1]-d.labRH[0]===20)});test('field inferred area not actual installed area',()=>{const d=read();assert(Math.abs((d.fieldDailyG/1000)/d.fieldAreaL-71/148)<1e-9);assert(d.matchedFieldSorbentMass===null)});test('no yearly accepted yield transfer',()=>{const d=read();assert(d.fieldAcceptedFraction===null&&d.actualAnnual===null);assert(Math.abs(d.fieldDailyG/1000*365-129.575)<1e-9)});
