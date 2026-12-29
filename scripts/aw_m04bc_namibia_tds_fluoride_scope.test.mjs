import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04bc_namibia_tds_fluoride_scope.json',import.meta.url),'utf8'));
test("reported historical TDS comparator",()=>{const d=read();assert(d.reported.tds_range[1]<d.reported.historic_group_A_limit&&d.reported.tds_mean>d.reported.tds_range[0])});test("narrative separate and unmeasured endpoint",()=>{const d=read();assert(d.reported.narrative_approx[1]!==d.reported.tds_range[1]&&d.reported.fluoride==="not analysed")});test("no full eligibility",()=>{const d=read();assert(Object.values(d.toy).some(x=>x===null)&&d.actual_accepted===null&&d.actual_flush_fraction===null)});
