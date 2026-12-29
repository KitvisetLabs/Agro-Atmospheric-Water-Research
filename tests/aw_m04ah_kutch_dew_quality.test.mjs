import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04ah_kutch_dew_quality.json',import.meta.url),'utf8'));
test('pH independent gate',()=>{const d=read();assert(d.ph<d.source_india_ph_low);assert(Math.pow(10,d.source_india_ph_low-d.ph)>57);assert(d.hardness_mg_l<d.source_who_hardness)});test('different sites',()=>{const d=read();assert(d.tds_mg_l/d.other_site_tds_mg_l>4.25);assert(d.actual_accepted_fraction===null)});test('no generalized quality pass',()=>{const d=read();assert(d.sample_date==='2006-04');assert(d.coliform_report==='absent');assert(d.actual_treated_pass===null)})
