import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03jn_standley_silkwood_distinct_site_season.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://era.daf.qld.gov.au/id/eprint/11713/1/QJAAS_38%5B2%5D_1981_pp163-177_standley.pdf#page=9");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{const sum=a=>a.reduce((x,y)=>x+y,0);near(sum(d.pangola_1974_kg_dm_ha),d.reported_totals[0]);near(sum(d.pangola_1975_kg_dm_ha),d.reported_totals[1]);near(d.reported_totals[1]/d.reported_totals[0],d.ratio);assert.ok(d.pangola_1975_kg_dm_ha[1]<d.pangola_1974_kg_dm_ha[1]);assert.equal(d.actual_irrigation_m3,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
