import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02an_mxene_beads_field_mass_balance.json',import.meta.url),'utf8'));
test('mass roles and conditional separate headroom',()=>{const {facts:f,derived:d}=read();assert(Math.abs(f.uptake_g_g-f.release_g_g-f.reported_retained)<1e-12);assert(Math.abs(f.release_g_g-f.collected_g_g-f.reported_uncollected)<1e-12);assert(Math.abs(d.retained_loss_fraction+d.collection_loss_fraction-1)<1e-12);assert(Math.abs(d.overall_ratio_of_means-d.release_ratio_of_means*d.collection_ratio_of_means)<1e-12);assert(d.perfect_release_same_capture_g_g>d.perfect_collection_g_g&&d.perfect_both_g_g>d.perfect_release_same_capture_g_g);assert(Math.abs(d.field_total_mean_collected_g-1.94)<1e-12)});
test('distinct lab and field scopes',()=>{const {facts:f,gates:g}=read();assert(f.test_dates.length===3&&f.night_h===12&&f.day_h===7);assert(f.lab_cycles*f.lab_cycle_h===200);assert(f.derived_losses);assert(Object.values(g).every(v=>!v))});
