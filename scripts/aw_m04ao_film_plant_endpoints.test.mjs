import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04ao_film_plant_endpoints.json',import.meta.url),'utf8'));
test('root and sprout not same endpoint',()=>{const d=read();assert(Math.abs(d.rootMM/d.sproutMM-3)<1e-9);assert(d.controlRootMM===null&&d.controlSproutMM===null)});test('unknown control can reverse comparison',()=>{const d=read();assert(d.rootMM-d.syntheticControlRoots[0]>0);assert(d.rootMM-d.syntheticControlRoots[2]<0);assert(d.actualVariance===null)});test('separate gas endpoint',()=>{const d=read();assert(Math.abs(d.controlCO2ppm-d.plantCO2ppm-531.6)<1e-9);assert(d.fullQuality===null)});
