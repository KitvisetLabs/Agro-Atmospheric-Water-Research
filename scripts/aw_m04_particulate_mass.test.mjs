import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04g_particulate_mass.json',import.meta.url),'utf8'));
function mass(v,c){return Number.isFinite(v)&&v>0&&Number.isFinite(c)&&c>=0?v*c:null}
test('site-specific comparisons and hypothetical volume dilution confound',()=>{
 const x=read(),r=x.reported,d=x.derived;
 assert(r.Al_reference_exceed_industrial_pct-r.Al_reference_exceed_urban_pct===d.Al_reference_exceed_diff_pp);
 assert(r.turb_reference_exceed_industrial_pct-r.turb_reference_exceed_urban_pct===d.turb_reference_exceed_diff_pp);
 assert(r.industrial_PM_association_metals.length!==r.urban_abstract_PM_association_metals.length);
 assert(r.urban_outlook_mentions_no_PM_relationship===true&&r.urban_abstract_PM_association_metals.includes('Ca'));
 for(const z of x.synthetic_cases)assert(mass(z.volume_L,z.concentration_mg_L)===z.mass_mg);
 assert(x.synthetic_cases[1].concentration_mg_L<x.synthetic_cases[0].concentration_mg_L&&x.synthetic_cases[1].mass_mg>x.synthetic_cases[0].mass_mg);
 assert(mass(1,null)===null&&mass(-1,2)===null);
 assert(x.actual_site_sample_counts===null&&x.actual_local_quality===null&&x.actual_local_validated_criteria===null&&x.actual_LCOW===null);
});
