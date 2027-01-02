import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01lz_tulua_shade_site_contrast.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repository.unad.edu.co/jspui/handle/10596/64076");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.ml_65[0]/d.ml_65[1],d.site_ratio[0]);near(d.ml_80[0]/d.ml_80[1],d.site_ratio[1]);near((d.ml_80[0]-d.ml_65[0])*100/d.ml_65[0],d.shade_change_pct[0]);near((d.ml_80[1]-d.ml_65[1])*100/d.ml_65[1],d.shade_change_pct[1]);assert.equal(d.local_area_rate,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
