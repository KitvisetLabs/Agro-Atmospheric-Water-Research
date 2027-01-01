import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ko_putthidech_sena_panel_area.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://wydawnictwo.pan.pl/index.php/jwld/article/download/1012/836#page=2");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.farms*(d.end-d.start+1),d.farm_years);near(d.area_km2*100,d.reported_ha);near(d.area_km2*1e6/1600,d.calculated_rai);near(d.reported_rai-d.calculated_rai,d.discrepancy_rai);assert.equal(d.actual_awg_service,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
