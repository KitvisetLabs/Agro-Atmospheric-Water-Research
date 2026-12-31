import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04hg_shang_solubility_vs_aerosol_load.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.marpolbul.2024.116711");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.fog_air_conc_ratio[0]*(1+d.fog_haze_solubility_change_pct[0]/100),.2912);near(d.fog_air_conc_ratio[1]*(1+d.fog_haze_solubility_change_pct[1]/100),1.6408);assert.equal(100-d.dry_deposition_share_pct[1],11);assert.equal(100-d.dry_deposition_share_pct[0],44);assert.equal(d.actual_liquid_conc,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
