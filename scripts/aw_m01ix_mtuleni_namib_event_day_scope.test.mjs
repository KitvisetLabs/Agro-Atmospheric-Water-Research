import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ix_mtuleni_namib_event_day_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01IX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/wp-content/uploads/2015/08/Conf_1998_Villio_Evaluation_in_Namibia.pdf#page=2");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{d.event_l_m2.forEach((v,i)=>{near(v*d.fog_events[i]/d.record_days[i],d.recomputed_day_l_m2[i]);assert.ok(Math.abs(d.recomputed_day_l_m2[i]-d.reported_day_l_m2[i])<.001)});near(d.wet_dry_klipneus[0]/d.wet_dry_klipneus[1],d.wet_dry_ratio);assert.equal(d.local_rate,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
