import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04br_zheng_screening_lead_censor_boundary.json',import.meta.url),'utf8'));
test('AW-M04BR source scope',()=>{assert.ok(d.source.startsWith('https://'));assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M04BR calculated boundaries',()=>{assert.equal(d.derived_upper_comparator_ratio,1.5);assert.ok(d.hypothetical_below_bound_ug_l.every(v=>v<d.reported_lead_less_than_ppb));assert.ok(d.hypothetical_below_bound_ug_l[0]<10&&d.hypothetical_below_bound_ug_l[1]>10);});
test('AW-M04BR no acceptance promotion',()=>{assert.equal(d.accepted,null);});
