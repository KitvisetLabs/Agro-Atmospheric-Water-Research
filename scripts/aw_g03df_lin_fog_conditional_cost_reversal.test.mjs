import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03df_lin_fog_conditional_cost_reversal.json',import.meta.url),'utf8'));
test('AW-G03DF source identity',()=>{assert.equal(d.id,'AW-G03DF');assert.equal(d.source,'https://doi.org/10.3390/biomimetics10030143');});
test('AW-G03DF arithmetic and adverse',()=>{assert.ok(d.rates[1]>d.rates[0]);assert.ok(d.conditional_five_index>d.conditional_bump_index);assert.equal(d.actual_lcow,null);});
test('AW-G03DF evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
