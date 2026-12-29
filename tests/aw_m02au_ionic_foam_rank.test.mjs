import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02au_ionic_foam_rank.json',import.meta.url),'utf8'));
test('rank reversal',()=>{const d=read();assert(d.pam.lab>d.pdm.lab);assert(d.pam.field<d.pdm.field)});test('conditional unit cost',()=>{const d=read();assert(Math.abs(d.conditional_ratio-112/101)<1e-12);assert(1.10/d.pdm.field<1/d.pam.field);assert(1.12/d.pdm.field>1/d.pam.field)});test('independent conditions',()=>{const d=read();assert(d.actual_recovery===null);assert(d.actual_cost===null);assert(d.cycles===50)})
