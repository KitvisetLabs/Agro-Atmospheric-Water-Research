import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04bg_condensate_treatment_stage_cut.json',import.meta.url),'utf8'));
test("stage recovery mass balance",()=>{const d=read();assert(d.toy.permeate.every((v,i)=>v+d.toy.residual[i]===d.toy.feed))});test("criterion scopes differ",()=>{const d=read();assert(d.recovery.BOD5_le5<d.recovery.BOD5_le10&&d.recovery.BOD5_le10<d.recovery.abstract_lower&&d.paired_conditions===null)});test("no generalized acceptance",()=>{const d=read();assert(d.actual_intended_use_acceptance===null&&d.actual_cost===null)});
