import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03eo_ruensuk_rice_season_and_soil_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03EO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://li01.tci-thaijo.org/index.php/anres/article/download/249298/170422/1017002");});
test('source arithmetic and negative controls',()=>{assert.deepEqual(d.dry_AWD_total_m3_ha.map(x=>x*160),[801760,1058400]);assert.deepEqual(d.dry_Farmer_total_m3_ha.map(x=>x*160),[828320,1264000]);near(d.dry_qualitative_yield_gain_sites/d.sites,.875);assert.equal(d.wet_water_comparison,null);assert.equal(d.local_aw_increment,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
