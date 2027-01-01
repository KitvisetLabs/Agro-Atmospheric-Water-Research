import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04kq_baton_rouge_molar_trace_conversion.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04KQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/16308781/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.as_umol_l*d.as_g_mol,d.as_ug_l);near(d.pb_umol_l*d.pb_g_mol,d.pb_ug_l);near(d.acid_cases/d.events,d.acid_event_fraction);assert.ok(d.acid_case_ph<d.ph_mean);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
