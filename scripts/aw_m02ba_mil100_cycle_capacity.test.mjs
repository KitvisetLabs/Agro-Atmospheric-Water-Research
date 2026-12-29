import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02ba_mil100_cycle_capacity.json',import.meta.url),'utf8'));
test('plateau loss is not a stable lifetime',()=>{const d=read();assert(Math.abs(d.green[0]-d.green[2]-.047)<1e-10);assert(Math.abs(d.thermal[0]-d.thermal[2]-.079)<1e-10);assert(d.longTerm===null)});test('conditional equal conversion cost premium',()=>{const d=read();assert(Math.abs(d.green[2]/d.thermal[2]-479/391)<1e-9);assert(d.green[2]/d.thermal[2]>d.green[0]/d.thermal[0])});test('greater uptake does not establish greater release',()=>{const d=read();assert(d.greenHysteresis[0]>d.thermalHysteresisFirst);assert(d.green[2]*.7<d.thermal[2]*.9);assert(d.collection===null)});
