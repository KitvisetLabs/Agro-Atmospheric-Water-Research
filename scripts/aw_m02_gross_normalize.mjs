// AW-M01E original normalization of cited source-reported aggregates.
// A gross water source record is not a verified usable water record.
function normalizeGross(input){
 const keys=["cumulative_water_L","collector_reference_area_m2","calendar_days_observed"];
 const missing=keys.filter(k=>input[k]===null||input[k]===undefined);
 if(missing.length)return {status:"BLOCKED_DATA",missing,gross_L_m2_day:null,net_usable_L_m2_day:null};
 for(const k of keys)if(typeof input[k]!=="number"||!Number.isFinite(input[k])||input[k]<0)throw Error("invalid "+k);
 if(input.collector_reference_area_m2<=0||input.calendar_days_observed<=0)throw Error("nonpositive denominator");
 if(!["source_reported_period","nominal_period","synthetic_period"].includes(input.coverage_basis))throw Error("unknown coverage basis");
 if(!["dew_only","fog_only","rain_only","mixed_unknown"].includes(input.water_origin))throw Error("unknown water origin class");
 const gross=input.cumulative_water_L/input.collector_reference_area_m2/input.calendar_days_observed;
 const y={status:input.water_origin==="mixed_unknown"?"MIXED_PRECIPITATION_NOT_ATTRIBUTABLE":input.coverage_basis==="nominal_period"?"NOMINAL_GROSS_MODEL_ONLY":input.coverage_basis==="synthetic_period"?"SYNTHETIC_GROSS_ONLY":"SOURCE_GROSS_ONLY",gross_L_m2_day:gross,net_usable_L_m2_day:null,actual_LCOW:null};
 if(input.event_days!==undefined&&input.event_days!==null){
  if(!Number.isInteger(input.event_days)||input.event_days<0||input.event_days>input.calendar_days_observed)throw Error("invalid event count");
  if(input.event_days===0&&input.cumulative_water_L>0)throw Error("positive collection without listed events");
  y.event_day_fraction=input.event_days/input.calendar_days_observed;
  y.event_only_gross_L_m2_day=input.event_days===0?null:input.cumulative_water_L/input.collector_reference_area_m2/input.event_days;
 }
 return y;
}
function evaluateScalePenalty(smallYield,largeYield,matchedConditions){
 if(!matchedConditions)return {status:"BLOCKED_UNMATCHED",ratio:null};
 if(!Number.isFinite(smallYield)||!Number.isFinite(largeYield)||smallYield<=0||largeYield<0)throw Error("invalid matched yields");
 return {status:"MODEL_ONLY_RATIO",ratio:largeYield/smallYield,reduction_fraction:1-largeYield/smallYield};
}
export {normalizeGross,evaluateScalePenalty};
