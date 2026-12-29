import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03bg_humidifier_net_power.json',import.meta.url),'utf8'));
test('conditional energy threshold',()=>{const d=read();assert(Math.abs(d.humidifierKW/d.warmDry.maxReportedGain-8/35)<1e-9);const ratio=p=>(p+.16)/(p*1.7);assert(ratio(.2)>1&&ratio(.3)<1)});test('startup inventory remains separate',()=>{const d=read();assert(d.startupL===.25);assert(d.actualNetSeries===null&&d.actualBaselineKW===null)});test('climates not interchangeable',()=>{const d=read();assert(d.arid.RH===12&&d.warmDry.RH===21&&d.quality===null)});
