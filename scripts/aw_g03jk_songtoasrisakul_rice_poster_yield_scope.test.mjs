import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03jk_songtoasrisakul_rice_poster_yield_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://events.thailandricehub.org/icrf2026/abstract-poster-session?id=104&layout=abstract&view=program");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.biotec1_awd_kg_rai-d.biotec1_cf_kg_rai,d.biotec1_delta);near(d.rd61_awd_kg_rai-d.rd61_cf_kg_rai,d.rd61_delta);near(d.biotec1_awd_kg_rai/d.biotec1_cf_kg_rai,d.biotec1_ratio);near(d.rd61_awd_kg_rai/d.rd61_cf_kg_rai,d.rd61_ratio);assert.equal(d.actual_irrigation_m3,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
