import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02y_dew_drainage_tradeoff.json',import.meta.url),'utf8'));
test('source chamber means and omission',()=>{const d=read();assert(d.rows.length===7);const a=d.rows.filter(x=>x.L_m2!==null).sort((a,b)=>b.L_m2-a.L_m2);assert(a[0].surface==='Plasma');assert(a[5].surface==='Petal');assert(d.rows[6].L_m2===null);assert(d.duration_h===4);});
test('early shedding and cost reversal',()=>{const d=read(),get=s=>d.rows.find(x=>x.surface===s),p=get('Plasma').L_m2,r=get('REF').L_m2,u=get('Dupont');assert(u.first_slide_min<get('REF').first_slide_min);assert(u.L_m2<r);assert(Math.abs(p/r-1.1722488038277512)<1e-12);assert(1.2/p>1/r);assert(p*.8<r);assert(d.actual_local_L===null&&d.actual_energy_kWh===null&&d.actual_lifetime_cost===null);});
