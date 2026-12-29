// AW-G03A original arithmetic. FAO, land evaluation for irrigated agriculture,
// Agronomic factors, A.6.1: https://www.fao.org/4/x5648e/x5648e0e.htm
// 1 mm over 1 m² = 1 L. Net field deficit defined separately from inlet supply.
function demandScreen(input){
 const missing=[];
 const req=(k,min,max)=>{let x=input[k];if(x===null||x===undefined){missing.push(k);return null}if(typeof x!=="number"||!Number.isFinite(x)||x<min||x>max)throw Error("invalid "+k);return x};
 const area=req("irrigated_area_m2",0,1e9),deficit=req("net_root_zone_deficit_mm_day",0,100),eff=req("field_application_efficiency",0,1),other=req("other_water_available_at_field_inlet_L_day",0,1e12);
 if(eff===0)throw Error("zero application efficiency");
 if(typeof input.ambient_condition_id!=="string"||!input.ambient_condition_id.trim())missing.push("ambient_condition_id");
 if(missing.length)return {status:"BLOCKED_DATA",missing,awg_usable_required_L_day:null};
 const root=area*deficit,inlet=root/eff,residual=Math.max(0,inlet-other);
 return {status:"MODEL_ONLY_DEMAND",ambient_condition_id:input.ambient_condition_id,root_zone_required_L_day:root,field_inlet_required_L_day:inlet,other_water_credited_L_day:Math.min(inlet,other),awg_usable_required_L_day:residual};
}
function supplyScale(demand,input){
 if(demand.status!=="MODEL_ONLY_DEMAND")return {status:"BLOCKED_DEMAND",modules_required:null,collector_area_m2:null};
 const target=demand.awg_usable_required_L_day;
 if(input.ambient_condition_id!==demand.ambient_condition_id)return {status:"BLOCKED_AMBIENT",modules_required:null,collector_area_m2:null};
 if(input.yield_boundary!=="net_usable_at_field_inlet")return {status:"BLOCKED_BOUNDARY",modules_required:null,collector_area_m2:null};
 const cap=input.net_usable_per_module_L_day,areaRate=input.net_usable_collector_L_m2_day;
 for(const [k,x] of [["module output",cap],["area rate",areaRate]])if(x!==null&&x!==undefined&&(typeof x!=="number"||!Number.isFinite(x)||x<0))throw Error("invalid "+k);
 // Alternatives, not additive. Null/zero positive-demand yield means unbounded or unknown.
 const modules=target===0?0:cap>0?Math.ceil(target/cap):null;
 const area=target===0?0:areaRate>0?target/areaRate:null;
 return {status:target===0?"NO_RESIDUAL_DEMAND":(modules===null&&area===null)?"NO_VERIFIED_SUPPLY_SCALE":"MODEL_ONLY_ALTERNATIVE_SCALES",modules_required:modules,collector_area_m2:area,required_usable_L_day:target,actual_device_count:null,actual_area:null,actual_lcow:null};
}
export {demandScreen,supplyScale};
