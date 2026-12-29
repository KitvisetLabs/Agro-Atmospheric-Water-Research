import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04aq_kenya_gravity_manual_scope.json',import.meta.url),'utf8'));
test('gross is not unattended',()=>{const d=read();assert(d.sourceIncludesManual&&d.actualGravityFractions===null);assert(d.highGrossLPerM2>d.lowGrossLPerM2)});test('conditional higher total loses gravity ranking',()=>{const d=read();assert(Math.abs(d.highGrossLPerM2*d.illustrativeHighGravity-17.71)<1e-9);assert(d.highGrossLPerM2*d.illustrativeHighGravity<d.lowGrossLPerM2*d.illustrativeLowGravity)});test('minimum relative retrieval for parity',()=>{const d=read();assert(Math.abs(d.lowGrossLPerM2/d.highGrossLPerM2-189/253)<1e-9);assert(d.actualQuality===null)})
