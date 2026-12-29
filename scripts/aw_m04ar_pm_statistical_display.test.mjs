import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04ar_pm_statistical_display.json',import.meta.url),'utf8'));
test('literal interval flags',()=>{const d=read();assert(d.rows[0].lo<0&&d.rows[0].p<.05);assert(d.rows[1].s>d.rows[1].hi);assert(d.rows[2].lo>d.rows[2].hi)});test('well-ordered local comparison',()=>{const r=read().rows[3];assert(r.lo<=r.s&&r.s<=r.hi&&r.p<.05)});test('unknown scale blocks prediction',()=>{const d=read();assert(d.actualModelScale===null&&d.actualWaterPrediction===null)})
