import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03fw_rice_salinity_water_service_loss.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03FW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.4067/S0718-58392023000500510");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(1-d.irrigation_AWD_printed[0]/d.irrigation_CF_printed[0],1-3.927/5.869);near(1-d.irrigation_AWD_printed[1]/d.irrigation_CF_printed[1],1-4.072/5.406);near(1-d.moderate_salinity_yield_loss_fraction,.918);assert.ok(d.WP_gain_pct[0]>d.WP_gain_pct[1]);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
