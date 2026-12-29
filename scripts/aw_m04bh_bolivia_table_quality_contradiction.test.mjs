import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04bh_bolivia_table_quality_contradiction.json',import.meta.url),'utf8'));
test("all listed site values contradict narrative criteria",()=>{const d=read();assert(d.reported_pH_range[1]<d.listed_pH[0]&&d.total_coliform_range[0]>=d.listed_coliform_upper_exclusive&&d.faecal_coliform_range[0]>=d.listed_coliform_upper_exclusive&&d.sites===4)});test("followup not same site set",()=>{const d=read();assert(d.later_school_coliform_nondetect&&d.paired_followup===null)});test("no acceptance prevalence",()=>{const d=read();assert(d.actual_accepted===null&&d.actual_sample_prevalence===null)});
