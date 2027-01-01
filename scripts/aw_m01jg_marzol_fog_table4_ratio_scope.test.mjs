import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01jg_marzol_fog_table4_ratio_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/wp-content/uploads/2015/08/Conf_2001_Marzol_Fog_Rural_Drinking_Water.pdf#page=4");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{const sum=a=>a.reduce((s,v)=>s+v,0);assert.equal(d.sfc_column.length,d.paired_days);near(sum(d.sfc_column),d.printed_total_sfc);near(sum(d.small_column),d.printed_total_small);near(sum(d.printed_daily_ratios)/d.paired_days,d.mean_rounded_relations);near(Math.round(d.mean_rounded_relations*10)/10,d.printed_relation);near(d.ratio_total,d.printed_total_sfc/d.printed_total_small);assert.ok(Math.abs(d.ratio_total-d.printed_relation)>.1);assert.equal(d.actual_qualified_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
