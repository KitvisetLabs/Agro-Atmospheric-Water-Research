import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03pl_pangola_irrigation_nutrient_identity.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://kmweb.moa.gov.tw/redirect_files.php?file_name=ValS3vdS0VdyJyTz9ILh4Zr85QvGY1QHFhv5Eb8K7gR4uOQg99Yb4VXdop3qBLWBKk5hSKZKiVDbAWGEqualWGEqualiYPQGPzfMbC7vLXWGSlashPWGSlashxOVoSydbiWZXLdOSZ92ullEKxA4wrPoqrV9Q3bxcQJ1PqJt59JwpWGPlusIb&id=297987#page=2");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){near(d.cu_mg_l[i]*d.fictional_l/1000,d.cu_g[i]);near(d.zn_mg_l[i]*d.fictional_l/1000,d.zn_g[i]);}assert.ok(d.total_n_mg_l[0]<d.ammonium_n_mg_l[0]);assert.equal(d.nitrogen_range_hold,true);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
