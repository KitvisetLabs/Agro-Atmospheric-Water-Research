import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03x_kc_pg_acceptance_dependency_interval.json',import.meta.url),'utf8'));
test('independent uncertainty cannot be replaced by common dependence silently',()=>{const {kc:k,pg:p}=read();assert(k.independent_delta[0]===-130&&k.independent_delta[1]===482);assert(k.common_delta[0]===160&&k.common_delta[1]===192);assert(p.independent_hay_minus_fresh[0]<0&&p.independent_hay_minus_fresh[1]>0);assert(p.common_hay_minus_fresh[0]<0&&p.common_hay_minus_fresh[1]<0);assert(p.common_hay_minus_fresh[0]>p.independent_hay_minus_fresh[0]&&p.common_hay_minus_fresh[1]<p.independent_hay_minus_fresh[1])});
test('rights and physical correlation absent',()=>{const {actual:a,gates:g}=read();assert(Object.values(a).every(v=>v===null));assert(Object.values(g).every(v=>v===false))});
