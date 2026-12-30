import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01ca_braid_frame_cover_rank_scope.json',import.meta.url),'utf8'));
test("source boundary",()=>{const d=read();assert.equal(d.id,"AW-M01CA");assert.ok(d.source.startsWith("https://doi.org/"));});
test("conditional arithmetic",()=>{const d=read();assert.ok(Math.abs(d.derived.volume_gain-(36.4/27-1))<1e-12);assert.ok(d.best_frame.volume_ml>d.best_cover.volume_ml&&d.best_frame.cover_flux<d.best_cover.cover_flux);assert.ok(Math.abs(d.derived.frame_area_m2-.05)<1e-10&&d.best_frame.cover===d.same_cover_comparator.cover);});
test("accepted unknown",()=>{const d=read();assert.equal(d.accepted,null)});
