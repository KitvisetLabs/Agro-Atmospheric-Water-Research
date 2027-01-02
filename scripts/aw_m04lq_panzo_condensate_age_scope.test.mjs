import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04lq_panzo_condensate_age_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repositorio.unilab.edu.br/jspui/bitstream/123456789/563/1/Pereira%20Domingos%20Panzo.pdf");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.new_turb_ntu/d.old_turb_ntu,d.turb_ratio);near(d.new_ec_us_cm/d.old_ec_us_cm,d.ec_ratio);assert.ok(d.new_turb_ntu-d.new_turb_plusminus<d.old_turb_ntu+d.old_turb_plusminus);assert.ok(d.new_ec_us_cm-d.new_ec_plusminus<d.old_ec_us_cm+d.old_ec_plusminus);assert.equal(d.microbial_panel,null);assert.equal(d.causal_age_effect,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
