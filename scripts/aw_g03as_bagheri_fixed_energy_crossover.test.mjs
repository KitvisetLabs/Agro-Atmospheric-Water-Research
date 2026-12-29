import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03as_bagheri_fixed_energy_crossover.json',import.meta.url),'utf8'));
test("fixed expense crossover",()=>{const d=read(),a=d.reported.A2,b=d.reported.A3,p=d.reported.historic_tariff_CAD_kwh,F=d.derived.threshold;assert(Math.abs(F/a.l_h+p*a.sec-(F/b.l_h+p*b.sec))<1e-8&&F>0&&F<.03)});test("rank reverses under fixed expense",()=>{const d=read(),a=d.reported.A2,b=d.reported.A3,p=d.reported.historic_tariff_CAD_kwh;assert(a.sec*p>b.sec*p&&.03/a.l_h+a.sec*p<.03/b.l_h+b.sec*p)});test("yield accuracy overlaps",()=>{const d=read();assert(d.reported.A2.l_h-d.reported.reported_yield_accuracy_kg_h<=d.reported.A3.l_h+d.reported.reported_yield_accuracy_kg_h&&d.actual_tariff===null&&d.actual_accepted===null)});
