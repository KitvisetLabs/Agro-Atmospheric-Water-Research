import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04hk_evans_fog_microbial_denominators.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.scitotenv.2018.08.045");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.Namib_bacterial_OTUs/d.Namib_events,136.25);near(d.Maine_bacterial_OTUs/d.Maine_events,59.25);assert.equal(d.Namib_events+d.Maine_events,12);assert.equal(d.Maine_fungal_OTUs,null);assert.equal(d.pathogenicity,null);assert.equal(d.CFU_per_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
