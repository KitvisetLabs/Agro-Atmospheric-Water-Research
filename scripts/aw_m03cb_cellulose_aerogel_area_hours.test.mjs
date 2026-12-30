import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03cb_cellulose_aerogel_area_hours.json',import.meta.url),'utf8'));
test("calendar output",()=>{const d=read();assert.ok(Math.abs(d.derived.avg_g_day*d.days-d.total_g)<1e-8)});
test("nonidentifiable area times duration",()=>{const d=read();assert.ok(Math.abs(d.derived.area_m2_if_calendar*24*d.days-d.derived.area_m2_if_8h*8*d.days)<1e-9);assert.equal(d.actual_area_m2,null);assert.equal(d.actual_active_hours,null)});
test("accepted held",()=>{const d=read();assert.equal(d.accepted,null)});
