import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04n_tea_fog_chemistry.json',import.meta.url),'utf8'));
test('relative enrichment and residual hold',()=>{const d=read(),f=d.synthetic_volume_fraction,near=(a,b,t=.0001)=>Math.abs(a-b)<t;assert(d.fog_rain_enrichment.Mg/d.fog_rain_enrichment.K===10);assert(near(d.fog_rain_enrichment.K*f,.22));assert(near(d.fog_rain_enrichment.Mg*f,2.2));assert(d.fog_rain_enrichment.K*f<1&&d.fog_rain_enrichment.Mg*f>1);assert(d.fog_ag_factor.includes("DON")&&!d.rain_ag_factor_reported);assert(JSON.stringify(d.negative_seasalt_correction)==='["Cl","Mg"]');const z=d.synthetic_tracer_rows.map(x=>x.total-x.tracer*x.k);assert(JSON.stringify(z)==='[-2,4,0]');assert(d.synthetic_tracer_rows.every(x=>x.total>=0));assert(z[0]<0);assert(d.source_absolute_concentrations===null&&d.source_sample_counts===null&&d.actual_local===null);});
