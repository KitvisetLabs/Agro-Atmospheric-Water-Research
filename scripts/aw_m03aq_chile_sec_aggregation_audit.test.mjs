import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03aq_chile_sec_aggregation_audit.json',import.meta.url),'utf8'));
test('table aggregation and nearest rounding do not force ratio equivalence',()=>{const {facts:f,derived:d}=read();const rows=f.Copiapo;let v=0,e=0,sum=0,n=0;for(const x of rows){v+=x.volume_L;e+=x.energy_kWh;sum+=x.printed_SEC;if((x.energy_kWh-.5)/(x.volume_L+.5)>x.printed_SEC+.0005||(x.energy_kWh+.5)/(x.volume_L-.5)<x.printed_SEC-.0005)n++}assert(v===37946&&e===21250);assert(Math.abs(e/v-d.annual_volume_weighted_SEC)<1e-12);assert(Math.abs(sum/12-f.printed_avg_SEC)<.0005);assert(n===12&&n===d.nearest_rounding_disjoint_rows);assert(d.annual_volume_weighted_SEC<d.unweighted_printed_SEC)});
test('historical price arithmetic and zero-yield gate',()=>{const {facts:f,derived:d,gates:g}=read();assert(Math.abs(d.reported_SEC_max_cost-.178992)<1e-12);assert(d.reported_SEC_max_cost>f.printed_cost_range_USD_L[1]);assert(f.zero_production_cases.length===2);assert(Object.values(g).every(v=>!v))});
