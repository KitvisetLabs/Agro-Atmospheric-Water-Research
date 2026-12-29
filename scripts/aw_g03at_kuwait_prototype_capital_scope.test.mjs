import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03at_kuwait_prototype_capital_scope.json',import.meta.url),'utf8'));
test("capex denominator",()=>{const d=read();assert(Math.abs(d.derived.field_capex_l-550/(.231*365*.8))<1e-9)});test("using model denominator biases toy cost",()=>{const d=read();assert(d.derived.field_capex_l>d.derived.chamber_capex_l&&d.derived.chamber_capex_l>d.derived.model_capex_l&&Math.abs(d.derived.field_capex_l/d.derived.model_capex_l-d.derived.field_model_cost_ratio)<1e-9)});test("not actual cost",()=>{const d=read();assert(d.actual_lifetime===null&&d.actual_full_cost===null&&d.actual_accepted===null)});
