import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03ay_tec_accepted_electricity_floor.json',import.meta.url),'utf8'));
test("cost conditional arithmetic",()=>{const d=read();for(let i=0;i<3;i++)assert.ok(Math.abs(d.gross_SEC_kWh_L*d.synthetic_tariff_THB_kWh/d.synthetic_accepted_fractions[i]-d.derived.electricity_floor_THB_L[i])<1e-9)});
test("zero accepted yields undefined floor",()=>{const d=read();assert.equal(d.synthetic_accepted_fractions[3],0);assert.equal(d.derived.electricity_floor_THB_L[3],null)});
test("no actual paid total",()=>{const d=read();assert.equal(d.actual_tariff,null);assert.equal(d.actual_accepted_fraction,null);assert.equal(d.actual_LCOW,null)});
