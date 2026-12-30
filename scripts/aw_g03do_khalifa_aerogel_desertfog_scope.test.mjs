import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03do_khalifa_aerogel_desertfog_scope.json',import.meta.url),'utf8'));
test('AW-G03DO source identity',()=>{assert.equal(d.id,'AW-G03DO');assert.equal(d.source,'https://doi.org/10.3390/polym18232948');});
test('AW-G03DO arithmetic and adverse',()=>{assert.equal(d.reported_cycle_l_kg*d.synthetic_valid_fraction,d.conditional_qualified_l_kg);assert.equal(d.actual_solar_ai_iot_validated,false);assert.equal(d.actual_lcow,null);});
test('AW-G03DO evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
