import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04ap_greenhouse_acute_aging_scope.json',import.meta.url),'utf8'));
test('acute and farm windows not interchangeable',()=>{const d=read();assert(d.greenhouseDays*24*60/d.acuteMinutes===672);assert(d.actualLongTermWaterQuality===null)});test('acute endpoint does not predict longer endpoint',()=>{const d=read();assert(d.syntheticLaterInhibition[0]===d.acuteInhibition);assert(d.syntheticLaterInhibition[1]>d.acuteInhibition)});test('structural exposure is not cycle life',()=>{const d=read();assert(d.humidAirExposureYears===1&&d.cycleCount===15);assert(d.actualFieldLifetime===null)})
