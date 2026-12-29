import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02f_residue_evidence.json',import.meta.url),'utf8'));
const near=(a,b,t=1e-8)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t);
function matchedRecovery({uptake,fraction,sameRun,observedCollection}) { return sameRun===true && observedCollection===true && Number.isFinite(uptake) && uptake>=0 && Number.isFinite(fraction) && fraction>=0 && fraction<=1 ? uptake*fraction : null; }
test('distinct liquid and vapor uptake, no release-to-collection inference',()=>{
const x=read(),r=x.rice_husk,b=x.bagasse;
near(r.liquid_uptake_percent/100,x.derived.rice_liquid_uptake_kg_kg);
near(r.vapor_low_percent/100,x.derived.rice_vapor_uptake_kg_kg[0]);
near(r.vapor_high_percent/100,x.derived.rice_vapor_uptake_kg_kg[1]);
assert(x.derived.rice_liquid_uptake_kg_kg>x.derived.rice_vapor_uptake_kg_kg[1]);
assert(matchedRecovery({uptake:r.vapor_high_percent/100,fraction:r.desorbed_fraction_reported_lower_bound,sameRun:false,observedCollection:false})===null);
assert(r.blank_absolute_L===null && r.water_quality_verification===null);
near(b.uptake_kg_kg*b.kinetic_fraction_lower_bound,x.derived.bagasse_90min_strict_lower_kg_kg);
assert(matchedRecovery({uptake:b.uptake_kg_kg,fraction:b.desorbed_1sun_lower_bound,sameRun:null,observedCollection:false})===null);
});
test('source matched straw collection and mass-balance exclusions',()=>{
const x=read(),s=x.straw;
near(matchedRecovery({uptake:s.outdoor_adsorbed_kg_per_kg,fraction:s.condensed_fraction_of_adsorbed,sameRun:true,observedCollection:true}),x.derived.straw_outdoor_collected_kg_kg);
near(x.derived.straw_outdoor_collected_kg_kg+x.derived.straw_adsorbed_not_collected_kg_kg,s.outdoor_adsorbed_kg_per_kg);
assert(matchedRecovery({uptake:1.29,fraction:.69,sameRun:false,observedCollection:true})===null);
assert(matchedRecovery({uptake:.81,fraction:1.01,sameRun:true,observedCollection:true})===null);
assert(matchedRecovery({uptake:.81,fraction:null,sameRun:true,observedCollection:true})===null);
assert(matchedRecovery({uptake:0,fraction:.69,sameRun:true,observedCollection:true})===0);
assert(x.actual_local_LCOW===null&&x.actual_pangola_material_test===null&&x.actual_local_usable_water===null);
});
