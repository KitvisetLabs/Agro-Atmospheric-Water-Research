import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04az_monduver_dry_deposition_scope.json',import.meta.url),'utf8'));
test("sample types not interchangeable",()=>{const d=read();assert(d.reported.dedicated!==d.reported.permanent)});test("toy chemical compliance does not establish full acceptance",()=>{const d=read();assert(d.toy.every(x=>!(x.chem&&x.micro===true)))});test("missing methods held",()=>{const d=read();assert(d.numeric_concentrations===null&&d.microbiology===null&&d.actual_accepted===null)});
