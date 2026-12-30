import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04dz_khalifa_aerogel_cycle_rounding_scope.json',import.meta.url),'utf8'));
test('AW-M04DZ source identity',()=>{assert.equal(d.id,'AW-M04DZ');assert.equal(d.source,'https://doi.org/10.3390/polym18232948');});
test('AW-M04DZ arithmetic and adverse',()=>{assert.equal(d.conditional_min_pct,100);assert.ok(d.conditional_max_pct>100.1);assert.equal(d.raw_sd_confirmed,false);assert.equal(d.actual_salt_chemistry,null);});
test('AW-M04DZ evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
