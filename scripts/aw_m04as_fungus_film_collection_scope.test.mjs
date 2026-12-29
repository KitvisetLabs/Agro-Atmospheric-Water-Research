import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04as_fungus_film_collection_scope.json',import.meta.url),'utf8'));
test('reported mean plus minus arithmetic not CI',()=>{const d=read();assert(Math.abs(d.ambientCollection-d.spread-.2123)<1e-9);assert(Math.abs(d.ambientCollection+d.spread-.3977)<1e-9);assert(d.spreadType===null)});test('conditional equal cost denominator',()=>{const d=read();assert(Math.abs(d.ambientCollection/(d.ambientCollection-d.spread)-3050/2123)<1e-9);assert(d.actualCost===null)});test('no paired capture rate or safety',()=>{const d=read();assert(d.uptakeHours!==d.releaseHours);assert(d.actualQuality===null)})
