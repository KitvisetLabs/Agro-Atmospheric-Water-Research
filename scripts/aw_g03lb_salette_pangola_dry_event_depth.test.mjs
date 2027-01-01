import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03lb_salette_pangola_dry_event_depth.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://afpf-asso.fr/index.php?download=335&token=c16b0ba6e27c1efb0d74a94026afe433#page=1");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.irrigation_event_mm*1600,d.conditional_event_l_rai);near(d.conditional_event_l_rai/d.cadence_days,d.conditional_average_l_rai_day);near(d.harvest_side_m**2/d.plot_side_m**2,d.harvest_plot_area_fraction);assert.equal(d.actual_irrigation_event_count,null);assert.equal(d.local_awg_supply,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
