import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03kq_sudchit_maetaeng_rice_water.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://water.rid.go.th/hwm/cropwater/iwmd/omdirrw/paper/paper006.pdf");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.comparison_m3_rai-d.experimental_m3_rai,d.saved_m3_rai);near(d.saved_m3_rai/d.comparison_m3_rai*100,d.saved_pct);near(d.experimental_kg_rai/d.experimental_m3_rai,d.experimental_wue);near(d.comparison_kg_rai/d.comparison_m3_rai,d.comparison_wue);assert.equal(d.plots_per_treatment,1);assert.equal(d.actual_awg_delivery,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
