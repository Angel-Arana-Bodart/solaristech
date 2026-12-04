const assert=require('node:assert/strict'),E=require('../study-engine.js'),C=require('../study-catalog.js'),R=require('../study-report.js'),D=E.defaults,copy=x=>JSON.parse(JSON.stringify(x));
const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} != ${b}`);
const r=E.calculate(D);
// Hand calculation: 1.728 + 1.8 + 1.2 + .78 = 5.508; 216 + 300 + 300 + 130 = 946 W.
near(r.energy,5.508);near(r.connected,946);near(r.annual,1101.6);assert(r.eligible);
assert.equal(r.n,14);near(r.kw,10.22);near(r.generation,40.88);near(r.annualGeneration,14921.2);near(r.displaced,1101.6);
near(r.grossSaving,4480.2072);near(r.netSaving,3480.2072);near(r.total,244536.65);
assert.equal(r.batteries,2);near(r.usable,7.3728);near(r.autonomyDays,7.3728/5.508);assert.equal(r.purchased,34);
// Two independent 19.393 A MPPT inputs remain within 22 A; parallel strings don't.
near(r.current,19.393);assert(!E.calculate({...D,np:2}).eligible);
for(const x of [{inverter:'min'},{battery:'ritar'},{ns:1},{ns:20},{availableBase:2,availableWidth:2},{loadV:277}]){const bad=E.calculate({...D,...x});assert(!bad.eligible);assert.equal(bad.generation,null);assert.equal(bad.displaced,null);assert.equal(bad.payback,null);}
assert.throws(()=>E.calculate({...D,availableBase:13}));assert.throws(()=>E.calculate({...D,availableWidth:11}));
const noBank=E.calculate({...D,autonomy:0});assert.equal(noBank.batteries,0);assert.equal(noBank.usable,0);assert(noBank.eligible);
const zeroTariff=E.calculate({...D,tariff:0});near(zeroTariff.netSaving,-1000);assert.equal(zeroTariff.payback,null);
const closed=E.calculate({...D,days:1});near(closed.displaced,5.508);assert(closed.displaced<=closed.annual);
const lowUse=E.calculate({...D,use:0});near(lowUse.displaced,0);assert.equal(lowUse.payback,null);
const zero=E.calculate({...D,loads:[{name:'Sin consumo',q:0,w:0,h:0}]});near(zero.energy,0);assert.equal(zero.batteries,0);near(zero.displaced,0);
const a=E.autoSize(D);assert.deepEqual(a,{ns:5,np:1,trackers:1,n:5});assert(E.calculate({...D,...a}).eligible);near(E.calculate({...D,...a}).generation,14.6);
const ideal=E.idealSpace({...D,availableBase:100,availableWidth:100});near(ideal.totalBase,ideal.availableBase);near(ideal.totalWidth,ideal.availableWidth);assert(E.calculate({...D,...ideal}).eligible);
for(const k of Object.keys(E.ranges))assert.throws(()=>E.calculate({...D,[k]:NaN}),k);
const report=R.build(D,r,'03/12/2026');assert.equal(report.author,'Ángel David Arana Bodart');assert.equal(report.metrics.generation,r.generation);assert.equal(report.metrics.total,r.total);assert(report.sections.some(s=>s.links&&s.links.length>=7));
assert(!R.html(R.build({...D,project:'<img src=x onerror=alert(1)>'},r)).includes('<img src=x'));
const source=copy(D);E.calculate(source);assert.deepEqual(source,D);assert.equal(C.batteries.alp.kwh,5.12);
console.log('V5 OK: cálculo manual, calendario, precios, pallets, MPPT, batería, incompatibilidades, cabida, autonomía, entradas inválidas y reporte coherente.');
