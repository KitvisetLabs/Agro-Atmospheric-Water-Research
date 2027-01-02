import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03sb_nepal_cultivar_and_governance_saving.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03SB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://eprints.lancs.ac.uk/id/eprint/74045/2/Howell_et_al_2015_Food_and_Energy_Security.pdf#page=3");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++)near(100*(1-d.awd_m3_m2[i]/d.cf_m3_m2[i]),d.conditional_saving_pct[i]);near(100*(1-(d.awd_m3_m2[0]+d.awd_m3_m2[1])/(d.cf_m3_m2[0]+d.cf_m3_m2[1])),d.pooled_equal_rep_saving_pct);assert.equal(d.adoption_established,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
