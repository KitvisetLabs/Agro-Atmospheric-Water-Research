import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02lb_pautz_mixed_feed_atmospheric_origin_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US20060124440A1/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(Math.max(0,d.synthetic_gross_condensate_l-d.synthetic_evaporated_external_feed_l),d.conditional_atmospheric_min_l);near(Math.min(d.synthetic_gross_condensate_l,d.synthetic_initial_atmospheric_l),d.conditional_atmospheric_max_l);assert.ok(d.conditional_atmospheric_max_l<d.synthetic_gross_condensate_l);assert.equal(d.actual_source_fraction,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
