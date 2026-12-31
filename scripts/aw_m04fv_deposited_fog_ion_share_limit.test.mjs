import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fv_deposited_fog_ion_share_limit.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.4209/aaqr.230098");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.sampling_fog_days/d.campaign_calendar_days,11/21);near(d.NH4_pct+d.sulfate_pct+d.nitrate_pct,66);near(10**(d.pH[1]-d.pH[0]),10**.4);assert.ok(d.pH[1]<7);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
