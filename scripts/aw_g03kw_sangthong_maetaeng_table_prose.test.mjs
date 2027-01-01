import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03kw_sangthong_maetaeng_table_prose.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://water.rid.go.th/hwm/cropwater/iwmd/omdirrw/paper/paper031.pdf#page=5");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{assert.equal(d.treatments*d.replicates,d.design_cells);near(d.t4_m3_rai-d.t3_table_m3_rai,d.recomputed_table_saving_m3_rai);near(d.t4_m3_rai-d.t3_prose_m3_rai,d.recomputed_prose_saving_m3_rai);near(d.recomputed_prose_saving_m3_rai-d.recomputed_table_saving_m3_rai,2);near(d.recomputed_table_saving_m3_rai/d.t4_m3_rai*100,d.recomputed_table_pct);assert.equal(d.actual_awg_service,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
