import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03em_singh_dhanbad_exposure_scope.json',import.meta.url),'utf8'));
test('AW-M03EM source identity',()=>{assert.equal(d.id,'AW-M03EM');assert.equal(d.source,'https://doi.org/10.1080/09593330.2024.2422552');});
test('AW-M03EM arithmetic and adverse',()=>{assert.ok(Math.abs(d.conditional_mean_per_exposure[0]/d.conditional_mean_per_exposure[1]-2)<1e-12);assert.equal(d.actual_exposure_nights,null);assert.equal(d.actual_yield_distribution,null);});
test('AW-M03EM evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
