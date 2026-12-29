import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04ax_voc_transfer_scope.json',import.meta.url),'utf8'));
test('compound-specific scope',()=>{const d=read();assert(d.reported_transfer_drivers.includes('polarity')&&d.reported_transfer_drivers.includes('relative_humidity'))});test('toy mass load despite concentration dilution',()=>{const d=read();assert(d.scenario.gross_l.every((v,i)=>Math.abs(v*d.scenario.arbitrary_concentration_unit_l[i]-d.scenario.load[i])<1e-12));assert(d.scenario.arbitrary_concentration_unit_l[1]<d.scenario.arbitrary_concentration_unit_l[0]&&d.scenario.load[1]>d.scenario.load[0])});test('no quality inference',()=>{const d=read();assert(d.actual_concentrations===null&&d.actual_acceptance===null)});
