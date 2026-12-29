import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04f_microbial_censoring.json',import.meta.url),'utf8'));
function scopeStatus(state,loq,controls){
 if(controls!==true||state==='INHIBITED')return {class:'UNDETERMINED',value:null,upper:null};
 if(state==='BLQ'&&Number.isFinite(loq)&&loq>0)return {class:'CENSORED',value:null,upper:loq};
 if(state==='TNTC'&&Number.isFinite(loq)&&loq>0)return {class:'LOWER_BOUND',value:null,lower:loq};
 return {class:'UNDETERMINED',value:null,upper:null};
}
test('actual report status denominators and distinct reference scopes',()=>{
 const x=read(),r=x.qPCR_sample_rows,h=x.HPC,d=x.derived;
 assert(r.raw_blq+r.treated_blq+r.treated_inhibited===d.total_qPCR_rows);
 assert((r.raw_blq+r.treated_blq)*r.targets_per_row===d.total_target_entries_BLQ);
 assert(r.treated_inhibited*r.targets_per_row===d.total_target_entries_inhibited);
 assert(r.treated_inhibited/(r.treated_blq+r.treated_inhibited)===d.treated_inhibited_fraction);
 assert(h.treated_above_surface_water_reference_count/h.treated_sample_count===d.treated_HPC_above_comparator_fraction);
 assert(h.reference_applies_to_AWG===false);
 assert(scopeStatus('INHIBITED',100,true).class==='UNDETERMINED');
 assert(scopeStatus('BLQ',50,true).upper===50);
 assert(scopeStatus('BLQ',50,true).value===null);
 assert(scopeStatus('BLQ',50,false).class==='UNDETERMINED');
 assert(scopeStatus('BLQ',null,true).class==='UNDETERMINED');
 assert(scopeStatus('TNTC',5000,true).lower===5000);
 assert(scopeStatus('TNTC',50000,true).value===null);
 assert(x.actual_local_qualified_microbe_criteria===null&&x.actual_local_quality===null&&x.actual_LCOW===null);
});
