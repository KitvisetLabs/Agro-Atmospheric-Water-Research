import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ll_humaita_condensate_ec_and_scaling_holds.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://riu.ufam.edu.br/bitstream/prefix/5646/2/TCC_RomarioPereira_Engenharia_Ambiental.pdf");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.five_total_daily_l,d.five_mean_daily_volumes_l.reduce((a,b)=>a+b));near(d.room9_prose_ec_min_ms_cm/d.room9_table_ec_min_ms_cm,10);near(d.room9_prose_ec_max_ms_cm/d.room9_table_ec_max_ms_cm,10);near(d.phosphorus_ratio,d.phosphorus_sample9_mg_l/d.source_phosphorus_comparator_mg_l);near(d.conditional_equal_unit_projection_l,d.reported_five_unit_rate_l_h/5*d.assumed_total_units*d.assumed_runtime_h);near(d.printed_daily_projection_l,d.conditional_equal_unit_projection_l*5);assert.equal(d.actual_23unit_metered_l,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
