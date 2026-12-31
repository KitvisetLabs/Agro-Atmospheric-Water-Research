import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ii_wu_drip_rice_irrigation_match.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03II");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.2166/wpt.2026.596");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.cf_irrig_m3_ha-d.di_irrig_m3_ha,6734);near(d.di_irrig_m3_ha/d.cf_irrig_m3_ha,9775.6/16509.6);near(d.di_wue_kg_m3/d.cf_wue_kg_m3-1,.425);near(d.cf_wue_kg_m3/d.di_wue_kg_m3,.2/.285);assert.equal(d.wue_treatment_significant,false);assert.equal(d.actual_awg_increment,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
