import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02lm_adaptive_patent_adsorption_phase_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US20250012058A1/en");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near((d.long_adsorbed_g-d.short_adsorbed_g)/d.long_adsorbed_g,d.relative_loss);near((d.long_minutes-d.short_minutes)/d.long_minutes,d.time_reduction);near((d.short_adsorbed_g/d.short_minutes)/(d.long_adsorbed_g/d.long_minutes),d.phase_rate_ratio);assert.equal(d.humidity_consistency,'held');assert.equal(d.liquid_water_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
