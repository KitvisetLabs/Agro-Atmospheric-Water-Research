import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ft_pangola_tdn_not_dry_harvest.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03FT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://revistas.upr.edu/index.php/jaupr/article/download/11235/9486#page=4");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.common_TDN_lb_acre-d.giant_TDN_lb_acre,3729.25);near(d.common_TDN_lb_acre-d.signal_TDN_lb_acre,288.25);near(d.common_TDN_lb_acre*365/d.trial_days,12643.75*365/613);assert.notEqual(d.common_TDN_lb_acre-d.giant_TDN_lb_acre,3329.75);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
