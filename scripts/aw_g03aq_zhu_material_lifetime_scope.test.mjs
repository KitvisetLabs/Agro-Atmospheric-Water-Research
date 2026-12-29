import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03aq_zhu_material_lifetime_scope.json',import.meta.url),'utf8'));
test("material cost at assumed days",()=>{const d=read();assert(d.derived.at20.every((x,i)=>Math.abs(x-d.reported.usd_kg[i]/(d.reported.first_liquid_l_kg*d.toy.accepted_fraction*20))<1e-9))});test("hypothetical fivefold lifetime changes expense",()=>{const d=read();assert(d.derived.at100.every((x,i)=>Math.abs(x*5-d.derived.at20[i])<1e-9))});test("no actual lifetime promotion",()=>{const d=read();assert(d.actual_field_life===null&&d.actual_full_lcow===null&&d.actual_accepted===null)});
