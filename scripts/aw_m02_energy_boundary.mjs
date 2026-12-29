// AW-M02D source-bound electrical energy accounting (original).
// PV/grid metering at the same device electrical-input boundary; thermal kept separate.
const good=x=>typeof x==="number"&&Number.isFinite(x)&&x>=0;
function energyLedger(input){
 const keys=["grid_to_device_kWh","pv_to_device_kWh","other_electric_to_device_kWh","thermal_to_device_kWh","gross_collected_L","net_usable_L"];
 for(const k of keys)if(input[k]!==null&&input[k]!==undefined&&!good(input[k]))throw Error("invalid "+k);
 if(input.net_usable_L!=null&&input.gross_collected_L!=null&&input.net_usable_L>input.gross_collected_L)throw Error("net exceeds gross");
 if(input.measurement_boundary!=="same_device_input_full_cycle")return {status:"PARTIAL_BOUNDARY_ONLY",grid_gross_kWh_L:null,total_electric_gross_kWh_L:null,total_electric_usable_kWh_L:null,total_thermal_usable_kWh_L:null,actual_lcow:null};
 const el=["grid_to_device_kWh","pv_to_device_kWh","other_electric_to_device_kWh"],unknown=el.filter(k=>input[k]==null);
 const gridGross=good(input.grid_to_device_kWh)&&input.gross_collected_L>0?input.grid_to_device_kWh/input.gross_collected_L:null;
 const E=unknown.length?null:el.reduce((s,k)=>s+input[k],0);
 const thermal=good(input.thermal_to_device_kWh)?input.thermal_to_device_kWh:null;
 const usable=input.net_usable_L>0&&input.qualified_point_of_use_review===true?input.net_usable_L:null;
 return {status:unknown.length||thermal===null||usable===null?"INCOMPLETE_FULL_SYSTEM":"DECLARED_ENERGY_LEDGER_ONLY",missing_electric:unknown,grid_gross_kWh_L:gridGross,total_electric_kWh:E,total_electric_gross_kWh_L:E!==null&&input.gross_collected_L>0?E/input.gross_collected_L:null,total_electric_usable_kWh_L:E!==null&&usable!==null?E/usable:null,total_thermal_usable_kWh_L:thermal!==null&&usable!==null?thermal/usable:null,actual_lcow:null};
}
export {energyLedger};
