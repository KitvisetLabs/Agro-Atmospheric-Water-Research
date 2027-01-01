import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02kw_van_de_mortel_2023_cooling_vs_water_service.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02KW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US20230277957A1/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){near(d.synthetic_cooling_kwh[i]/d.synthetic_wall_kwh[i],d.synthetic_cooling_ratio[i]);near(d.synthetic_wall_kwh[i]/d.synthetic_raw_water_l[i],d.synthetic_water_specific_energy[i]);}assert.ok(d.synthetic_cooling_ratio[1]>d.synthetic_cooling_ratio[0]&&d.synthetic_water_specific_energy[1]>d.synthetic_water_specific_energy[0]);assert.equal(d.actual_eer,null);assert.equal(d.actual_water_specific_energy,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
