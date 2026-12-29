function evaluateAWG(input){
 const missing=[];
 const requireNumber=(v,p)=>{if(v===null||v===undefined){missing.push(p);return null}if(typeof v!=="number"||!Number.isFinite(v)||v<0)throw new Error(`invalid nonnegative number: ${p}`);return v};
 for(const k of ["scenario_id","ambient_scenario_id","boundary_id","intended_use","evidence_label"]){if(typeof input[k]!=="string"||!input[k].trim())missing.push(k)}
 const rate=requireNumber(input.discount_rate,"discount_rate"),capex=requireNumber(input.installed_capex_thb,"installed_capex_thb");
 if(!Array.isArray(input.years)||input.years.length<1)missing.push("years");
 const keys=["gross_collected_L","internal_process_L","quality_rejected_L","delivery_loss_L","electric_kWh","electric_thb_per_kWh","thermal_kWh","thermal_thb_per_kWh","fixed_om_thb","labor_thb","consumables_thb","replacement_thb","treatment_storage_thb","other_cost_thb","end_of_life_thb","salvage_thb"];
 (Array.isArray(input.years)?input.years:[]).forEach((y,i)=>keys.forEach(k=>requireNumber(y[k],`years[${i}].${k}`)));
 if(missing.length)return {status:"BLOCKED_DATA",missing,lcow_thb_per_L:null,net_usable_L_sum:null};
 let pvCost=capex,pvWater=0,net=0,annual=[];
 for(let i=0;i<input.years.length;i++){const y=input.years[i];const losses=y.internal_process_L+y.quality_rejected_L+y.delivery_loss_L;
  if(losses>y.gross_collected_L)throw new Error("water losses exceed gross collected");
  const usable=y.gross_collected_L-losses;
  const energy=y.electric_kWh*y.electric_thb_per_kWh+y.thermal_kWh*y.thermal_thb_per_kWh;
  const other=y.fixed_om_thb+y.labor_thb+y.consumables_thb+y.replacement_thb+y.treatment_storage_thb+y.other_cost_thb+y.end_of_life_thb-y.salvage_thb;
  const cost=other+energy;
  const discount=(1+rate)**(i+1);pvCost+=cost/discount;pvWater+=usable/discount;net+=usable;
  annual.push({year:i+1,net_usable_L:usable,electric_kWh:y.electric_kWh,thermal_kWh:y.thermal_kWh,energy_cost_thb:energy,net_annual_cost_thb:cost});
 }
 if(!Number.isFinite(pvCost)||pvCost<0)throw new Error("invalid negative or nonfinite discounted cost");
 if(pvWater===0)return {status:"NO_USABLE_WATER",lcow_thb_per_L:null,net_usable_L_sum:net,discounted_cost_thb:pvCost,discounted_usable_L:pvWater,annual};
 return {status:"MODEL_ONLY",lcow_thb_per_L:pvCost/pvWater,net_usable_L_sum:net,discounted_cost_thb:pvCost,discounted_usable_L:pvWater,annual};
}
function compareAWG(inputs){
 if(inputs.length<2)return {status:"BLOCKED_COMPARISON",reason:"at least two inputs required"};
 const ref=inputs[0];for(const i of inputs){for(const k of ["ambient_scenario_id","boundary_id","intended_use","evidence_label"]){if(i[k]!==ref[k])return {status:"BLOCKED_COMPARISON",reason:`unmatched ${k}`};}}
 const evaluated=inputs.map(i=>({scenario_id:i.scenario_id,...evaluateAWG(i)}));if(evaluated.some(x=>x.status!=="MODEL_ONLY"))return {status:"BLOCKED_COMPARISON",reason:"incomplete or zero usable water",evaluated};
 return {status:"ILLUSTRATIVE_COMPARISON_ONLY",evaluated}; // intentionally not a ranked cheapest claim
}
export { evaluateAWG, compareAWG };
