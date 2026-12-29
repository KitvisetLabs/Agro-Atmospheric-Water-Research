import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {analyteScreen,packetScreen} from './aw_m04_quality_interval.mjs';
const j=JSON.parse(readFileSync(new URL('../models/aw_m04_quality_interval_synthetic.json',import.meta.url),'utf8'));
for(const c of j.cases)test(c.id,()=>{const r=analyteScreen(c.record,c.criterion);assert.equal(r.status,c.expected);assert.deepEqual(r,c.result)});
for(const c of j.packets)test(c.id,()=>{const r=packetScreen(c.packet);assert.equal(r.status,c.expected);assert.equal(r.water_use_authorized,false);assert.equal(r.actual_usable_L,null);assert.deepEqual(r,c.result)});
