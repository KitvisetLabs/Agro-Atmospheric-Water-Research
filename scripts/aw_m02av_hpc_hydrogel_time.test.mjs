import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02av_hpc_hydrogel_time.json',import.meta.url),'utf8'));
test('independent first-order fit',()=>{const d=read(),ta=-d.adsorption_h/Math.log(1-d.adsorption40_saturation),tr=-d.release_h/Math.log(1-d.release_fraction);assert(Math.abs(ta-.8685889638)<1e-8);assert(tr>3.1&&tr<3.11);assert(tr/ta>3.57)});test('time budget synthetic',()=>{const d=read();assert(24/(d.adsorption_h+d.release_h)===2);assert(d.actual40_equilibrium===null);assert(d.actual_liquid_yield===null)});test('conditional release not collection',()=>{const d=read();assert(Math.abs(d.uptake90_g_g*d.release_fraction-2.4192)<1e-12);assert(d.cycles_reported===10);assert(d.actual_lcow===null)})
