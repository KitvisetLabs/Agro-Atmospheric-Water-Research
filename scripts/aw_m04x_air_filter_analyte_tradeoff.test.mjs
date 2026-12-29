import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04x_air_filter_analyte_tradeoff.json',import.meta.url),'utf8'));
test('analyte-specific average removal gives incompatible rankings',()=>{const d=read(),b=d.scenario.baseline,p=d.source_fact.removal_pct,r=d.result;for(const name of ['MERV8','MERV12']){for(const [key,prop] of [['turbidity_NTU','turbidity'],['Al_ug_L','Al'],['Mn_ug_L','Mn']])assert(Math.abs(b[key]*(1-p[name][prop]/100)-r[name][key])<1e-9)}assert(r.MERV12.turbidity_NTU<r.MERV8.turbidity_NTU&&r.MERV12.Mn_ug_L<r.MERV8.Mn_ug_L&&r.MERV12.Al_ug_L>r.MERV8.Al_ug_L);assert(p.MERV8.Fe===null);});
test('unknown analyte and post-treatment quality cannot be inferred',()=>{const d=read();assert(!d.source.full_pdf_obtained&&d.scenario.not_actual_pair&&d.source_fact.Al_Mn_abstract_identical_range_unverified);assert(d.source_fact.reported_residual_concern.length===3&&Object.values(d.gates).every(x=>!x));});
