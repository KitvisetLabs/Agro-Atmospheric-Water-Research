import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01md_cerro_campana_calendar_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01MD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repositorio.upn.edu.pe/bitstream/handle/11537/44800/Lopez%20Esquivel%2C%20Jeidy%20Marita%20-%20Quispe%20Torres%2C%20Samanta%20Thamara%20-%20Embargado.pdf?isAllowed=y&sequence=1#page=10");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.september_sample_l/d.calendar_days,d.conditional_l_per_calendar_day);assert.equal(d.active_days,null);assert.equal(d.area_m2,null);assert.equal(d.quality_panel,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
