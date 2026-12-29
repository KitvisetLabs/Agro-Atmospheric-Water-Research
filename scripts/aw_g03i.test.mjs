import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03i_pangola_paid_displacement.json',import.meta.url),'utf8'));
test("mutually exclusive substitution and additive purchase",()=>{const d=read(),fee=d.source_fee_TBH_m3,b=d.synthetic_year1_budget_THB,head=(v,f)=>b-fee*v*(1-f);assert(head(100,0)===70&&head(120,0)===30);assert(head(100,.5)===170&&head(120,.5)===150);assert(head(100,1)===270&&head(120,1)===270);});test("cost displacement is not crop revenue or budget",()=>{const d=read(),v=120,c=d.source_fee_TBH_m3;assert(c*v*.5===120);assert(c*v===240);assert(d.synthetic_year1_budget_THB-c*v===30);assert(d.actual_fee===null&&d.actual_usable_machine_water_m3===null&&d.actual_fixed_cost===null&&d.actual_local_crop_margin===null);});
