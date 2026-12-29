import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03bx_bilayer_variant_separation.json',import.meta.url),'utf8'));
test("implied monolayer",()=>{const d=read();assert(Math.abs(d.derived.monolayer_uptake_implied-3.3)<1e-10)});test("reject cross-variant product",()=>{const d=read();assert(d.half_carbonized.uptake_g_g===null&&d.matched_collected_L_kg===null);assert(Math.abs(d.derived.cross_variant_product_invalid-3.8808)<1e-10)});test("no acceptance or lifetime",()=>{const d=read();assert(d.acceptance===null&&d.cycle_life===null)});
