import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02bc_raw_succulent_biomass.json',import.meta.url),'utf8'));
test('matched high humidity uptake mass ratios',()=>{const d=read().highCondition;assert(Math.abs(d.CR/d.silica-64/13)<1e-9);assert(Math.abs(d.AC/d.silica-54/13)<1e-9)});test('conditional release and conversion threshold',()=>{const d=read();assert(Math.abs(d.highCondition.CR*.85-1.088)<1e-9);assert(Math.abs(d.highCondition.AC*.85-.918)<1e-9);assert(d.highCondition.CR*.85*.2<d.highCondition.silica)});test('different humidity and missing usable output',()=>{const d=read();assert(d.moderateCondition.RH!==d.highCondition.RH);assert(d.actualPairedLiquid===null&&d.actualCost===null)});
