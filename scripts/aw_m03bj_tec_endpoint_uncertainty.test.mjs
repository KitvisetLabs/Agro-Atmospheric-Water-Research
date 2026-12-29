import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03bj_tec_endpoint_uncertainty.json',import.meta.url),'utf8'));
test('source condensation arithmetic',()=>{const d=read();assert(Math.abs(d.rows[0].g/(1000*d.rows[0].kg)-8/266)<1e-9);assert(Math.abs(d.rows[3].g/(1000*d.rows[3].kg)-19/371)<1e-9)});test('same absolute reading error yields different relative errors',()=>{const d=read();const u=r=>Math.hypot(d.vaporRelativeUncertainty,d.nominalResolutionML/r.g);assert(u(d.rows[0])>.063&&u(d.rows[0])<.064);assert(u(d.rows[3])>.028&&u(d.rows[3])<.029)});test('no universal 3% from optimal endpoint',()=>{const d=read();assert(d.nominalResolutionML/d.rows[0].g>.03);assert(d.actualRepeatUncertainty===null&&d.actualAccepted===null)})
