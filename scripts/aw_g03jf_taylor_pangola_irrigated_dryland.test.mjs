import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03jf_taylor_pangola_irrigated_dryland.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1080/00288233.1976.10426758");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{const sum=a=>a.reduce((x,y)=>x+y,0);assert.equal(sum(d.dry_kgDM_ha),d.printed_dry_total);assert.equal(sum(d.irrigated_kgDM_ha),d.printed_irrigated_total);near(d.printed_irrigated_total-d.printed_dry_total,11474);near(d.irrigated_kgDM_ha[1]-d.dry_kgDM_ha[1],d.printed_year2_increment);assert.equal(Math.round(d.printed_year2_increment/d.dry_kgDM_ha[1]*100),d.printed_year2_percent);assert.equal(d.irrigation_depth,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
