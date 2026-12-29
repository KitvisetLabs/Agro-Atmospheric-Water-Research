import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04s_pollution_quality_gates.json',import.meta.url),'utf8'));
test("analyte exception types not sample prevalence or certification",()=>{const d=read();assert(new Set(d.source_listed_exceedance_types).size===11);assert(Math.abs(11/d.parameters_analyzed-.1506849315068493)<1e-9);assert(Math.abs(10**(d.synthetic_neutral_pH-d.source_min_pH)-3162.277660168379)<1e-8);assert(d.actual_joint_sample_n===null&&d.actual_release===null);});test("same air marker cannot identify component contributions",()=>{const d=read(),c=d.synthetic_proxy_cases;assert(c.every(x=>x.air_marker===1));assert(c[0].external+c[0].internal===c[1].external+c[1].internal);assert(c[2].external+c[2].internal>c[0].external+c[0].internal);assert(d.actual_local_quality===null);});
