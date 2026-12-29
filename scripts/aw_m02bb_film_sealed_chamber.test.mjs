import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02bb_film_sealed_chamber.json',import.meta.url),'utf8'));
test('sealed air inventory and RH ratios',()=>{const d=read();assert(Math.abs(d.initialAirG-d.filmFinalAirG-2.02)<1e-9);assert(Math.abs((d.initialRH-d.filmRH)/(d.initialRH-d.molecularSieveRH)-69.1/4.5)<1e-9)});test('same air state conditional mass',()=>{const d=read();const g=x=>d.initialAirG*(d.initialRH-x)/d.initialRH;assert(Math.abs(g(d.silicaRH)-2.65*7.4/90.7)<1e-9);assert(Math.abs(g(d.filmRH)-2.02)<.01)});test('no extrapolation',()=>{const d=read();assert(d.collectedLiquid===null&&d.actualOutdoorRate===null);assert(d.initialAirG<3)})
