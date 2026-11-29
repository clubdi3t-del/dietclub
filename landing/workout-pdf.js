/* تحميل البرنامج الرياضي PDF – di3t.club
   الاستخدام:
   downloadWorkoutPDF({
     client:{name:"...", id:805},
     program:{title:"برنامج المبتدئ – المرحلة 2", start:"2026-11-16", place:"بيتي", perWeek:3, notes:"..."},
     days:[{title:"اليوم 1", focus:"أرجل وأرداف", exercises:[
        {name:"قرفصاء مبتدئ", en:"Beginner squat", sets:4, reps:13, rest:"45 ث", img:"https://.../squat.jpg", tip:"الظهر مستقيم"}
     ]}]
   });
   يفتح صفحة جاهزة للطباعة ← "حفظ كـ PDF" (يدعم العربي بشكل كامل بدون مكتبات).
*/
(function(){
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function workoutHTML(d){
 const P=d.program||{},C=d.client||{},today=new Date().toLocaleDateString("ar");
 const ex=e=>`<div class="ex"><div class="im">${e.img?`<img src="${esc(e.img)}" alt="">`:`<span>🏋️</span>`}</div>
   <div class="tx"><b>${esc(e.name)}</b>${e.en?`<i>${esc(e.en)}</i>`:""}
   <div class="pl">${e.sets?`<span>المجموعات <b>${esc(e.sets)}</b></span>`:""}${e.reps?`<span>التكرار <b>${esc(e.reps)}</b></span>`:""}${e.rest?`<span>الراحة <b>${esc(e.rest)}</b></span>`:""}</div>
   ${e.tip?`<p>💡 ${esc(e.tip)}</p>`:""}</div><div class="ck"></div></div>`;
 return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>البرنامج الرياضي - ${esc(C.name||"")}</title>
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap" rel="stylesheet">
<style>
@page{size:A4;margin:12mm}*{box-sizing:border-box}body{margin:0;font-family:Tajawal,system-ui,sans-serif;color:#1f2937;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.hd{background:linear-gradient(120deg,#04203f,#0a2647 55%,#0b3a72);color:#fff;border-radius:14px;padding:18px 20px;display:flex;justify-content:space-between;align-items:center}
.hd h1{margin:0;font-size:22px}.hd small{color:#93b4dc;font-size:12px;display:block;margin-top:4px}.br{text-align:left;font-weight:800;font-style:italic;font-size:18px}.br small{font-style:normal;font-weight:500}
.meta{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:12px 0}.meta div{background:#f3f6fb;border-radius:10px;padding:8px 10px;font-size:12px;color:#6b7280}.meta b{display:block;color:#0a2647;font-size:14px}
.day{break-inside:avoid-page;margin-top:14px}.dh{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #1a73f5;padding-bottom:4px;margin-bottom:8px}.dh b{font-size:17px;color:#0a2647}.dh span{font-size:12px;color:#6b7280}
.ex{display:flex;gap:12px;align-items:center;border:1px solid #e5e7eb;border-radius:12px;padding:8px;margin-bottom:8px;break-inside:avoid}
.im{width:86px;height:70px;flex:none;border-radius:10px;background:#eef5ff;display:grid;place-items:center;overflow:hidden}.im img{width:100%;height:100%;object-fit:cover}.im span{font-size:30px}
.tx{flex:1}.tx>b{font-size:15px}.tx i{display:block;font-style:normal;color:#9ca3af;font-size:11.5px;direction:ltr;text-align:right}
.pl{display:flex;gap:6px;margin-top:5px;flex-wrap:wrap}.pl span{background:#f3f6fb;border-radius:8px;padding:2px 8px;font-size:12px;color:#6b7280}.pl b{color:#1a73f5}
.tx p{margin:5px 0 0;font-size:12px;color:#475569}.ck{width:22px;height:22px;border:2px solid #cbd5e1;border-radius:6px;flex:none}
.nt{break-inside:avoid;margin-top:12px;background:#fff7e6;border-radius:10px;padding:10px 12px;font-size:12.5px;line-height:1.8;color:#7a4b00}
.ft{margin-top:14px;text-align:center;font-size:11px;color:#9ca3af;border-top:1px solid #eee;padding-top:8px}
.bar{position:fixed;top:0;left:0;right:0;background:#0a2647;color:#fff;padding:10px;text-align:center;font-size:14px}.bar button{margin-right:10px;border:0;background:#1a73f5;color:#fff;border-radius:8px;padding:6px 14px;font:inherit;font-weight:800;cursor:pointer}
@media screen{body{background:#f3f5f9;padding:60px 16px 20px}.pg{max-width:800px;margin:0 auto;background:#fff;padding:20px;border-radius:14px}}
@media print{.bar{display:none}}
</style></head><body>
<div class="bar">اختر "حفظ كـ PDF" من نافذة الطباعة <button onclick="print()">⬇ تحميل PDF</button></div>
<div class="pg">
<div class="hd"><div><h1>${esc(P.title||"البرنامج الرياضي")}</h1><small>${esc(C.name||"")}${C.id?` • رقم المشترك #${esc(C.id)}`:""}</small></div><div class="br">di3t.club<small><br>مركز التغذية العلاجية</small></div></div>
<div class="meta"><div>تاريخ البداية<b>${esc(P.start||today)}</b></div><div>مكان التمرين<b>${esc(P.place||"—")}</b></div><div>أيام بالأسبوع<b>${esc(P.perWeek||(d.days||[]).length)}</b></div><div>عدد التمارين<b>${(d.days||[]).reduce((a,x)=>a+(x.exercises||[]).length,0)}</b></div></div>
${(d.days||[]).map(x=>`<div class="day"><div class="dh"><b>${esc(x.title)}</b><span>${esc(x.focus||"")}</span></div>${(x.exercises||[]).map(ex).join("")}</div>`).join("")}
<div class="nt">⚠️ <b>قبل التمرين:</b> إحماء 5–10 دقائق. توقف فوراً إذا حسيت بألم حاد أو دوخة. اشرب ماء بين المجموعات.${P.notes?`<br>📝 ${esc(P.notes)}`:""}</div>
<div class="ft">di3t.club • مركز التغذية العلاجية • ترخيص رقم 4416887.01 • صدر في ${today}</div>
</div></body></html>`}
window.workoutHTML=workoutHTML;
window.downloadWorkoutPDF=function(d){const w=open("","_blank");if(!w){alert("اسمح بالنوافذ المنبثقة لتحميل الملف");return}
 w.document.open();w.document.write(workoutHTML(d));w.document.close();
 w.onload=()=>setTimeout(()=>w.print(),400)};
})();
