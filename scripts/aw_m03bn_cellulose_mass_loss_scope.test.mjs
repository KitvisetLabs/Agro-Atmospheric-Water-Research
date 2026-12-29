import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03bn_cellulose_mass_loss_scope.json',import.meta.url),'utf8'));
test('loss exceeds water uptake',()=>{const d=read();assert(d.cc_mass_loss_per_uptake.every((v,i)=>Math.abs(v-1-d.conditional_extra_loss_min_per_uptake[i])<1e-12));assert(d.cc_mass_loss_per_uptake.every((v,i)=>v-d.cc_reported_spread[i]>1))});test('ionic liquid different',()=>{const d=read();assert(d.ionic_liquid_mass_loss_per_uptake.every(v=>v<1))});test('no liquid recovery inferred',()=>{const d=read();assert(d.actual_salt_loss===null&&d.actual_collected_water===null&&d.actual_accepted_l===null)});
