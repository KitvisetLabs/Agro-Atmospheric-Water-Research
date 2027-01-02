import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03rq_ghana_rice_sensor_rank_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://journals.sta.uwi.edu/ojs/index.php/ta/article/view/8942");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{assert.equal(d.methods*d.varieties,d.treatments);assert.equal(d.treatments*d.replicates,d.conditional_plot_count);near(d.wfd_agra_t_ha/d.cf_agra_t_ha,d.conditional_yield_ratio);assert.equal(d.matched_tensiometer_yield,null);assert.equal(d.matched_irrigation_volume,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
