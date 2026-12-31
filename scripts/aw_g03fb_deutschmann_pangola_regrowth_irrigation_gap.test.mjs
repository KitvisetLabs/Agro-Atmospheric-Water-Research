import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03fb_deutschmann_pangola_regrowth_irrigation_gap.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03FB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1080/1828051X.2017.1293478");});
test('source arithmetic and negative controls',()=>{near(d.harvest_regrowth_days/d.reported_sprinkler_interval_days[1],d.synthetic_events_excluding_opening[0]);near(d.harvest_regrowth_days/d.reported_sprinkler_interval_days[0],d.synthetic_events_excluding_opening[1]);for(let i=0;i<2;i++)near(d.synthetic_events_excluding_opening[i]*d.synthetic_L_per_event,d.synthetic_total_L[i]);assert.equal(d.actual_water_L_per_event,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
