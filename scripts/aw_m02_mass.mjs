// AW-M02B original implementation; FAO-56 Allen et al. (1998), Eq.11:
// https://www.fao.org/4/X0490E/x0490e07.htm
// Dry-air basis and ideal gas partial pressures: FAO, Farm structures, ch.7:
// https://www.fao.org/4/s1250e/S1250E0r.htm
const requireFinite=(x,k,min,max)=>{if(typeof x!=="number"||!Number.isFinite(x)||x<min||x>max)throw Error("invalid "+k);return x};
const n=(v,k)=>requireFinite(v,k,0,Number.MAX_VALUE);
const fraction=(v,k)=>requireFinite(v,k,0,1);
const C=(v,k)=>requireFinite(v,k,0,60); // limited liquid-water temperature model, no icing
function saturationKPa(t){C(t,"temperature_C");return 0.6108*Math.exp(17.27*t/(t+237.3))}
function vaporState({temperature_C,relative_humidity_fraction,pressure_kPa,volume_m3}){
 const t=C(temperature_C,"temperature_C"),rh=fraction(relative_humidity_fraction,"relative_humidity_fraction"),p=requireFinite(pressure_kPa,"pressure_kPa",50,120),v=n(volume_m3,"volume_m3");
 const pw=rh*saturationKPa(t); if(pw>=p)throw Error("water partial pressure must be below total");
 const dryAirKg=(p-pw)*1000*v/(287.05*(t+273.15));
 const humidityRatio=0.62198*pw/(p-pw);
 return {dry_air_kg:dryAirKg,vapor_pressure_kPa:pw,humidity_ratio_kg_per_kg_dry_air:humidityRatio,water_vapor_kg:dryAirKg*humidityRatio};
}
function condenserScreen(input){
 const s=vaporState(input),t=C(input.outlet_temperature_C,"outlet_temperature_C");
 if(t>input.temperature_C)throw Error("cooling outlet warmer than inlet");
 const ps=saturationKPa(t),p=input.pressure_kPa;
 const wOut=Math.min(s.humidity_ratio_kg_per_kg_dry_air,0.62198*ps/(p-ps));
 const condensed=s.dry_air_kg*(s.humidity_ratio_kg_per_kg_dry_air-wOut);
 // FAO-56 Ch.3 latent heat approximation at ~20 C (2.45 MJ/kg).
 return {...s,ideal_condensed_kg:condensed,remaining_vapor_kg:s.water_vapor_kg-condensed,latent_heat_only_kWh_approx:condensed*2.45/3.6,net_usable_L:null,electric_kWh:null};
}
function fogScreen({liquid_water_g_m3,area_m2,normal_wind_m_s,event_seconds,capture_fraction}){
 // Advected suspended liquid droplets only, NOT vapor; no rain credit.
 const intercepted=n(liquid_water_g_m3,"liquid_water_g_m3")*n(area_m2,"area_m2")*n(normal_wind_m_s,"normal_wind_m_s")*n(event_seconds,"event_seconds")/1000;
 return {intercepted_liquid_kg:intercepted,collected_kg:intercepted*fraction(capture_fraction,"capture_fraction"),net_usable_L:null};
}
function sorbentScreen({fresh_air_vapor_kg,dry_sorbent_kg,working_capacity_kg_per_kg,release_fraction,collection_fraction}){
 // working capacity is cyclic difference, not equilibrium uptake alone.
 const cap=n(dry_sorbent_kg,"dry_sorbent_kg")*n(working_capacity_kg_per_kg,"working_capacity_kg_per_kg");
 const captured=Math.min(cap,n(fresh_air_vapor_kg,"fresh_air_vapor_kg"));
 const released=captured*fraction(release_fraction,"release_fraction");
 return {captured_kg:captured,released_kg:released,collected_kg:released*fraction(collection_fraction,"collection_fraction"),net_usable_L:null,regeneration_kWh:null};
}
function sharedVaporCheck(fresh_vapor_kg,claimed_capture_kg){
 const fresh=n(fresh_vapor_kg,"fresh_vapor_kg");if(!Array.isArray(claimed_capture_kg))throw Error("capture list required");
 const total=claimed_capture_kg.reduce((sum,x)=>sum+n(x,"claimed_capture_kg"),0);
 return {total_kg:total,remaining_kg:fresh-total,status:total<=fresh+1e-9?"MASS_CONSISTENT_ONLY":"MASS_VIOLATION"};
}
export {saturationKPa,vaporState,condenserScreen,fogScreen,sorbentScreen,sharedVaporCheck};
