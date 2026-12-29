import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03y_na_phu_proposed_supply.json',import.meta.url),'utf8'));
const d=read(),s=d.synthetic;const residual=(extra)=>Math.max(0,s.demand_L-s.existing_L-extra);const delivered=(extra)=>Math.min(residual(extra),s.awg_qualified_L);test("actual proposal does not confer supply",()=>{assert(d.stage==="survey and preparation to request budget");assert(Object.values(d.actual).every(x=>x===null));assert(d.location.province==="Maha Sarakham")});test("supplemental scenario is residual not double supply",()=>{assert(s.future_public_qualified_L.map(residual).join(",")==="60,25,0");assert(s.future_public_qualified_L.map(delivered).join(",")==="25,25,0");assert(residual(35)-delivered(35)===0)});test("distinct asset and location",()=>{assert(d.not_same_as.length===3);assert(d.location.receiving.includes("Nong Chum"))})
