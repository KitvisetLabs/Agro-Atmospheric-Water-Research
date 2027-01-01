import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ng_hossain_rice_conveyance_field_control.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03NG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.banglajol.info/index.php/BRJ/article/view/30625/20568#page=1");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(1-d.conveyance_loss_l_s_per_100m[1]/d.conveyance_loss_l_s_per_100m[0],d.ratio_reduction_from_rounded);assert.ok(d.ratio_reduction_from_rounded*100!==d.reported_conveyance_loss_reduction_percent);near(d.source_water_productivity_kg_m3[1]/d.source_water_productivity_kg_m3[0],d.conditional_productivity_ratio);for(let i=0;i<2;i++)near(1000/d.source_water_productivity_kg_m3[i],d.conditional_water_l_kg[i]);assert.equal(d.actual_local_pipe_loss,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
