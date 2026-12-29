import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01bb_desert_prototype_stage.json',import.meta.url),'utf8'));
test('model gross ratio and hypothetical duty',()=>{const d=read();assert(d.modelContinuousSorptionLDay/d.modelCondensationLDay===8.4);assert(Math.abs(d.designAutonomousAnnualLDay/d.modelContinuousSorptionLDay-25/42)<1e-9)});test('cross-stage ratio not measured duty',()=>{const d=read();assert(Math.abs(d.fieldAutumnApproxLDay/d.modelContinuousSorptionLDay-10/21)<1e-9);assert(d.matchedActualDuty===null)});test('accepted threshold under matched fictional costs',()=>{const d=read();assert(Math.abs(d.modelCondensationLDay/d.modelContinuousSorptionLDay-5/42)<1e-9);assert(d.actualCost===null)})
