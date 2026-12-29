import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02bq_patel_climate_power_scope.json',import.meta.url),'utf8'));
test("group implied power",()=>{const d=read();assert(Math.abs(d.derived.warm_kw-d.reported.warm.l_h*d.reported.warm.sec)<1e-9&&Math.abs(d.derived.dry_kw-d.reported.dry.l_h*d.reported.dry.sec)<1e-9)});test("SEC contrast not power contrast",()=>{const d=read();assert(d.derived.sec_ratio>6&&Math.abs(d.derived.warm_kw-d.derived.dry_kw)<.02)});test("chamber boundary not deployment",()=>{const d=read();assert(d.reported.chamber_conditions===7&&d.actual_auxiliary_energy===null&&d.actual_accepted===null)});
