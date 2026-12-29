import {saturationKPa} from './aw_m02_mass.mjs';
// Independent implementation of mathematical expressions from Swanson,
// Heliyon 9:e17062 (2023), Eq 2.2, 3.1 and C1:
// https://doi.org/10.1016/j.heliyon.2023.e17062
const Rv=461.5;
function check({temperature_C,relative_humidity_fraction:rh,pressure_kPa:P,recovery_fraction:rec}){
 if(!Number.isFinite(temperature_C)||temperature_C<0||temperature_C>60||!Number.isFinite(rh)||rh<0||rh>1||!Number.isFinite(P)||P<50||P>120||!Number.isFinite(rec)||rec<0||rec>1)throw Error("invalid state");
 const q=rh*saturationKPa(temperature_C)/P;return {rh,P,rec,q,scale:Rv*(temperature_C+273.15)/3.6e6};
}
function idealWork(input){
 const {rh,rec,q,scale}=check(input);if(rh===0)return {status:"NO_INLET_VAPOR",infinitesimal_kWh_per_kg:null,flowthrough_min_work_kWh_per_kg:null,actual_device_energy:null};
 const mix=-Math.log(rh);
 // g(u)=(1-1/u)*log(1-u), stable for small u.
 const g=u=>u===0?1:u===1?0:u<1e-6?1-u/2-u*u/6:(1-1/u)*Math.log1p(-u);
 const flow=mix+g(rec*q)-g(rec);
 const outRH=rh*(1-rec)/(1-rec*q);
 return {status:rec===0?"LIMIT_ONLY_NO_REMOVAL":"IDEAL_EXERGY_MODEL_ONLY",infinitesimal_kWh_per_kg:scale*mix,flowthrough_min_work_kWh_per_kg:scale*flow,outlet_rh_fraction:outRH,constant_outlet_humidity_separator_kWh_per_kg:outRH>0?-scale*Math.log(outRH):null,actual_device_energy:null,actual_usable_L:null};
}
function numericIntegral(input,n=4096){
 const {rh,rec,q,scale}=check(input);if(rh===0||rec===1)return null;
 if(!Number.isInteger(n)||n<1)throw Error("invalid quadrature");
 // Mean incremental ideal chemical potential difference over gradual removal; independent midpoint quadrature.
 let sum=0;for(let i=0;i<n;i++){const u=rec*(i+.5)/n;const localRH=rh*(1-u)/(1-u*q);sum+=-Math.log(localRH);}
 return scale*sum/n;
}
export {idealWork,numericIntegral};
