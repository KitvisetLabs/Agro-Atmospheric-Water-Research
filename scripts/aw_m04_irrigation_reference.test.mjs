import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04e_irrigation_reference.json',import.meta.url),'utf8'));
const HOLD='HOLD', NONE='NONE_REFERENCE', INTER='INTERMEDIATE_REFERENCE', SEV='SEVERE_REFERENCE';
function reference(ec,sar,b){
 const valid=Number.isFinite(ec)&&ec>=0;
 let salinity=!valid?HOLD:ec<b.salinity_ec_none_below?NONE:ec>b.salinity_ec_severe_above?SEV:INTER;
 let infiltration=HOLD;
 if(valid&&Number.isFinite(sar)&&sar>=0&&sar<6&&sar!==3){
   const lo=sar<3?b.sar_0_to_3_low_ec:b.sar_3_to_6_low_ec, hi=sar<3?b.sar_0_to_3_high_ec:b.sar_3_to_6_high_ec;
   infiltration=ec<lo?SEV:ec>hi?NONE:INTER;
 }
 return {salinity,infiltration,authorization:null};
}
test('historical guideline contextual counterexamples and explicit hold',()=>{
 const x=read(), b=x.selected_reference_boundaries;
 for(const r of x.fixtures){const y=reference(r.ec_dS_m,r.sar,b);assert(y.salinity===r.expect_salinity);assert(y.infiltration===r.expect_infiltration);assert(y.authorization===null);}
 assert(reference(null,1.5,b).infiltration===HOLD);
 assert(reference(.25,6,b).infiltration===HOLD);
 assert(reference(-.1,1.5,b).salinity===HOLD);
 assert(reference(.7,1.5,b).infiltration===INTER);
 assert(reference(.2,1.5,b).infiltration===INTER);
 assert(x.actual_qualified_site_criteria===null&&x.actual_agricultural_release===null&&x.actual_LCOW===null);
});
