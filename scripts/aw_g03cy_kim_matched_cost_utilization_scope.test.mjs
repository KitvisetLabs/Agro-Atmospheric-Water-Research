import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03cy_kim_matched_cost_utilization_scope.json',import.meta.url),'utf8'));
test('AW-G03CY source identity',()=>{assert.equal(d.id,'AW-G03CY');assert.equal(d.source,'https://doi.org/10.3390/su182111185');});
test('AW-G03CY arithmetic and adverse',()=>{assert.equal(d.conditional_electric_cost[0],d.reported_sec*d.synthetic_tariff_per_kwh);assert.equal(d.conditional_electric_cost[1],2*d.conditional_electric_cost[0]);assert.equal(d.conditional_electric_cost[2],null);});
test('AW-G03CY evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
