// AW-M03D daily-lumped timing sensitivity, original arithmetic. No hydraulic design.
function reserveScreen(input){
 if(input.capacity_L==null||input.initial_L==null||input.loss_fraction==null||!Array.isArray(input.days)||input.days.length===0)return {status:"BLOCKED_DATA",actual_storage_L:null};
 const n=(x,k)=>{if(typeof x!=="number"||!Number.isFinite(x)||x<0)throw Error("invalid "+k);return x};
 const cap=n(input.capacity_L,"capacity"),initial=n(input.initial_L,"initial"),lossRate=n(input.loss_fraction,"loss");
 if(initial>cap||lossRate>1||!["supply_before_demand","demand_before_supply"].includes(input.timing))throw Error("invalid reserve boundaries");
 if(input.days.some(d=>["awg_usable_fresh_L","other_usable_L","requested_field_inlet_L"].some(k=>d[k]==null)))return {status:"BLOCKED_DATA",actual_storage_L:null};
 let s=initial,days=[],total={fresh_L:0,other_L:0,requested_L:0,delivered_L:0,unmet_L:0,loss_L:0,overflow_L:0};
 for(const d of input.days){
  const fresh=n(d.awg_usable_fresh_L,"fresh"),other=n(d.other_usable_L,"other"),req=n(d.requested_field_inlet_L,"demand");
  const start=s,loss=s*lossRate;s-=loss;
  if(input.timing==="supply_before_demand")s+=fresh+other;
  const delivered=Math.min(s,req);s-=delivered;
  if(input.timing==="demand_before_supply")s+=fresh+other;
  const overflow=Math.max(0,s-cap);s-=overflow;
  const unmet=req-delivered;
  const residual=start+fresh+other-delivered-loss-overflow-s;
  if(Math.abs(residual)>1e-8)throw Error("mass conservation failure");
  days.push({start_L:start,fresh_L:fresh,other_L:other,requested_L:req,delivered_L:delivered,unmet_L:unmet,loss_L:loss,overflow_L:overflow,end_L:s,residual_L:residual});
  total.fresh_L+=fresh;total.other_L+=other;total.requested_L+=req;total.delivered_L+=delivered;total.unmet_L+=unmet;total.loss_L+=loss;total.overflow_L+=overflow;
 }
 return {status:"SYNTHETIC_DAILY_SCREEN_ONLY",days,total:{...total,end_L:s,residual_L:initial+total.fresh_L+total.other_L-total.delivered_L-total.loss_L-total.overflow_L-s},actual_storage_L:null,actual_lcow:null};
}
export {reserveScreen};
