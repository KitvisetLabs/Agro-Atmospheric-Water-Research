import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03jq_panomjan_rice_area_yield_baseline_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://events.thailandricehub.org/icrf2026/abstract-poster-session?id=156&layout=abstract&view=program");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.harvest_kg_approx/d.pilot_rai,d.kg_rai_recomputed);near(d.harvest_kg_approx/(d.pilot_rai*d.rai_to_ha),d.kg_ha_recomputed);assert.equal(d.flood_rai+d.drought_rai+d.rehabilitated_rai,d.network_rai);assert.equal(d.actual_irrigation_m3,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
