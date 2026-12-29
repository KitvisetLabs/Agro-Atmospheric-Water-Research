import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03an_cost_display_interval_scope.json',import.meta.url),'utf8'));
test("highlight overlaps annual under stated display rounding",()=>{const d=read();assert(d.daily_intervals.highlight[0]<=d.daily_intervals.annual[1]&&d.daily_intervals.annual[0]<=d.daily_intervals.highlight[1])});test("abstract interval disjoint",()=>{const d=read();assert(d.daily_intervals.abstract[0]>d.daily_intervals.annual[1])});test("intervals recompute independently",()=>{const d=read();const r=d.reported;for(const [k,c,v,h] of [["highlight",r.highlight_usd_l,r.peak_l_day,.05],["abstract",r.abstract_usd_l,r.peak_l_day,.05],["annual",r.annual_model_usd_l,r.annual_model_l_day,.005]]){assert(Math.abs((c-.0005)*(v-h)-d.daily_intervals[k][0])<1e-9);assert(Math.abs((c+.0005)*(v+h)-d.daily_intervals[k][1])<1e-9)}});
