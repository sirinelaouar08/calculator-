
// تعريف المواد: [اسم المادة, نسبة الامتحان, نسبة الأعمال الفصلية, المعامل]
const subjects=[
  ["Analyse 1",0.6,0.4,4],
  ["Structure Machine 1",0.6,0.4,3],
  ["Logiciels Libres",1,0,1],
  ["Langue",1,0,1],
  ["Electricité",0.6,0.4,2],
  ["Algèbre 1",0.6,0.4,2],
  ["Algo & Structure",0.6,0.4,5]
];

let container=document.getElementById("list");

// إنشاء واجهة لكل مادة
subjects.forEach((s,i)=>{
  container.innerHTML+=`
  <div class="subject">
    <div class="row">
      <div class="name">${s[0]}</div>
      <div class="coef">Coef ${s[3]}</div>
    </div>
    <div class="row">
      <input type="number" min="0" max="20" step="0.01" placeholder="Exam" id="e${i}">
      <input type="number" min="0" max="20" step="0.01" placeholder="CA" id="c${i}">
    </div>
    <div class="row">
      <div class="name">Moyenne matière :</div>
      <div class="coef" id="m${i}">0</div>
    </div>
  </div>`;
});

// دالة تحسب المعدل
function calc(){
  let total=0;
  let sumCoef=0;

  subjects.forEach((s,i)=>{
    let exam=parseFloat(document.getElementById("e"+i).value)||0;
    let ca=parseFloat(document.getElementById("c"+i).value)||0;

    if(exam<0) exam=0;
    if(exam>20) exam=20;
    if(ca<0) ca=0;
    if(ca>20) ca=20;

    localStorage.setItem("e"+i,exam);
    localStorage.setItem("c"+i,ca);

    let note = exam*s[1] + ca*s[2];
    document.getElementById("m"+i).innerHTML = note.toFixed(2);

    total += note * s[3];
    sumCoef += s[3];
  });

  let moy = total/sumCoef;
  let res=document.getElementById("res");
  let msg=document.getElementById("msg");

  res.innerHTML="Moyenne : "+moy.toFixed(2);
  msg.style.display="block";

  if(moy < 10){
    res.style.color="red";
    msg.innerHTML="ما تقلقش ان شاء الله تخدم فال S2 🙂";
  }
  else{
    res.style.color="lime"; // أخضر للمعدل ≥10
    msg.innerHTML="bravo خباش 🙂";
  }
}

// عند التحميل نخفي الرسالة ونسترجع البيانات
window.onload=()=>{
  document.getElementById("msg").style.display="none";
  subjects.forEach((s,i)=>{
    if(localStorage.getItem("e"+i))
      document.getElementById("e"+i).value=localStorage.getItem("e"+i);
    if(localStorage.getItem("c"+i))
      document.getElementById("c"+i).value=localStorage.getItem("c"+i);
  });
}

// تبديل الوضع الليلي والنهاري
function mode(){
  document.body.classList.toggle("light");
}

// إخفاء popup
function start(){
  document.getElementById("popup").style.display="none";
}
