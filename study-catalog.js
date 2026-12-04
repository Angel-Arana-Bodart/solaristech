(function(root){
'use strict';
const date='2026-12-03';
const sources={
 panel:'https://www.leaptonpv.com/upload/file/20260424/6942194e75be859dd3f8bbf64dcdecfc.pdf',
 min:'https://latam.growatt.com/upload/file/MIN_7000-10000TL-X2_Hoja_de_datos_MX_20260610.pdf',
 sph:'https://us.growatt.com/upload/file/SPH_8000-10000TL-HU-US_Datasheet_EN_202505.pdf',
 alp:'https://us.growatt.com/upload/file/ALP_LV-US_Battery_Datasheet_EN_202412.pdf',
 ritar:'https://ftp3.syscom.mx/usuarios/ftp/2026/05/29/1858/RES39220K__1_.pdf',
 compatibility:'https://us.growatt.com/upload/file/Growatt_Approved_LV_Battery_List.pdf'
};
const panel={brand:'LEAPTON',model:'LP210*210-M-66-NB-730W',watts:730,vmp:41.41,voc:49.4,imp:17.63,isc:18.74,betaVoc:-.0025,alphaIsc:.00046,length:2.384,width:1.303,mass:37.5,source:sources.panel,
 offer:{price:104909.99,pack:34,supplier:'SILYMX',date,url:'https://sily.mx/products/modulo-solar-fotovoltaico-730-w-bifacial-celda-topcon-tipo-n-voc-49-4-v-doble-vidrio-5400-pa',note:'Precio publicado por pallet de 34, IVA incluido; flete aparte. No se supone venta individual.'}};
const inverters={
 min:{brand:'GROWATT',model:'MIN 10000TL-X2',hybrid:false,acKW:10,maxDcKW:15,maxV:600,startV:80,mpptMin:60,mpptMax:550,mppts:3,maxI:18,maxIsc:24,strings:1,acLine:220,acNeutral:0,acMin:195,acMax:253,source:sources.min,
 offer:{price:21643.25,pack:1,supplier:'TechStore México',date,url:'https://techstore.mx/producto/225258',note:'Precio público con IVA. Sin puerto de batería; necesita red para producir.'}},
 sph:{brand:'GROWATT',model:'SPH 10000TL-HU-US',hybrid:true,acKW:10,maxDcKW:15,maxV:525,startV:130,mpptMin:150,mpptMax:450,mppts:3,maxI:22,maxIsc:27,strings:2,acLine:240,acNeutral:120,acMin:180,acMax:280,batMin:40,batMax:60,batI:200,source:sources.sph,
 offer:{price:70048.68,pack:1,supplier:'PGI Energy',date,url:'https://www.pgienergy.mx/productos/inversor-hibrido-growatt-sph-10kw-1f-split-phase-120-240v-y-230v-3-mppt-ups-10-ms-tl-hu-us/',note:'Precio público mostrado; tratamiento de IVA no declarado en la página consultada. Confirmar importe final y versión suministrada.'}}
};
const batteries={
 alp:{brand:'GROWATT',model:'ALP 5.0L-E2 US',kwh:5.12,usable:4.6,voltage:51.2,minV:46.4,maxV:57.6,amps:60,bankAmps:220,maxUnits:8,power:3,bankPower:11,compatible:['sph'],source:sources.alp,
 offer:{price:26788.99,pack:1,supplier:'SILYMX',date,url:'https://sily.mx/products/bateria-de-litio-lifepo4-48vdc-5kwh-instalacion-en-piso',note:'IVA incluido. Agotado en la consulta: requiere confirmar suministro. Base y cables se presupuestan aparte.'}},
 ritar:{brand:'EPCOM POWER LINE BY RITAR',model:'RES39220K',kwh:20.07,usable:18.063,voltage:51.2,minV:44.8,maxV:57.6,amps:200,bankAmps:1200,maxUnits:6,power:8.96,bankPower:53.76,compatible:[],source:sources.ritar,
 offer:{price:112078.35,pack:1,supplier:'TICSA Shop',date,url:'https://www.ticsashop.mx/producto.php?id=254481',note:'IVA incluido; sin existencia. La ficha da 20.07 kWh; el Excel redondea a 20. No se confirmó BMS con SPH. Prohibida conexión en serie.'}}
};
const excel={panelPrice:79848.53/34,inverterPrice:13801,batteryPrice:53011.59,chargerPrice:6800,tariff:4.067,panelCount:14,installationRate:.4,tax:.16,
 note:'Referencia histórica del archivo PanelesSolares.xlsx, Hoja2. Los precios no identifican proveedor, fecha ni tratamiento de IVA. El cargador BYD repite el modelo de la batería y se excluye del aula. La fórmula de ingreso anual no usa el consumo del aula.'};
root.StudyCatalog={date,panel,inverters,batteries,sources,excel};if(typeof module!=='undefined')module.exports=root.StudyCatalog;
})(typeof globalThis!=='undefined'?globalThis:this);
