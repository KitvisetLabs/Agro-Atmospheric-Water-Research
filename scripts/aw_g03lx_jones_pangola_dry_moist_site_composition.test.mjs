import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03lx_jones_pangola_dry_moist_site_composition.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tropicalgrasslands.info/public/journals/4/Historic/Tropical%20Grasslands%20Journal%20archive/PDFs/Vol_16_1982/Vol_16_03_82_pp118_127.pdf#page=4");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.dry_relative_remaining,d.dry_site_pangola_share_pct[1]/d.dry_site_pangola_share_pct[0]);near(d.moist_relative_remaining,d.moist_site_pangola_share_pct[1]/d.moist_site_pangola_share_pct[0]);near(d.dry_change_pp,d.dry_site_pangola_share_pct[1]-d.dry_site_pangola_share_pct[0]);near(d.moist_change_pp,d.moist_site_pangola_share_pct[1]-d.moist_site_pangola_share_pct[0]);assert.equal(d.actual_crop_water_volume_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
