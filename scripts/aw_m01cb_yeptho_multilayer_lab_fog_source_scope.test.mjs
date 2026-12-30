import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01cb_yeptho_multilayer_lab_fog_source_scope.json',import.meta.url),'utf8'));
test("source boundary",()=>{const d=read();assert.equal(d.id,"AW-M01CB");assert.ok(d.source.startsWith("https://doi.org/"));});
test("conditional arithmetic",()=>{const d=read();assert.ok(Math.abs(d.reported_g_cm2_h*10-d.derived.conditional_L_m2_h)<1e-12);assert.ok(Math.abs(d.reported_uncertainty_g_cm2_h*10-d.derived.conditional_uncertainty_L_m2_h)<1e-12);assert.equal(d.actual_net_atmospheric_water,null);});
test("accepted unknown",()=>{const d=read();assert.equal(d.accepted,null)});
