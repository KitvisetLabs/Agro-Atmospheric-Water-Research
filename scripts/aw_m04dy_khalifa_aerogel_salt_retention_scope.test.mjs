import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04dy_khalifa_aerogel_salt_retention_scope.json',import.meta.url),'utf8'));
test('AW-M04DY source identity',()=>{assert.equal(d.id,'AW-M04DY');assert.equal(d.source,'https://doi.org/10.3390/polym18232948');});
test('AW-M04DY arithmetic and adverse',()=>{assert.ok(Math.abs(d.conditional_retention_pct-d.reported_retention_pct)<.05);assert.equal(d.actual_chemical_salt_retention,null);assert.equal(d.actual_potability,null);});
test('AW-M04DY evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
