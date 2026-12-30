import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04di_kim_quality_excluded_replicate.json',import.meta.url),'utf8'));
test('AW-M04DI source identity',()=>{assert.equal(d.id,'AW-M04DI');assert.equal(d.source,'https://doi.org/10.3390/su182111185');});
test('AW-M04DI arithmetic and adverse',()=>{assert.ok(d.n_toc_k_retained<d.n_collected);assert.equal(Math.round(d.ec_condensate*100)*6,Math.round(d.ec_tap*100));assert.ok(Math.abs(d.ec_condensate/d.ec_tap-1/6)<1e-15);assert.equal(d.all_sample_k_zero,null);});
test('AW-M04DI evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
