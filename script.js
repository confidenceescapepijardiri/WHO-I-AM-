const missions = [
 {title:"Apa tiga hal yang kamu sukai dari dirimu?",hint:"Pikirkan hal-hal kecil maupun besar yang membuatmu menjadi dirimu.",icon:"🌿",tag:"KESUKAAN",prompt:"Coba sebutkan tiga hal yang kamu hargai dari dirimu sendiri."},
 {title:"Kegiatan apa yang paling kamu kuasai atau senangi?",hint:"Kegiatan yang membuatmu bersemangat juga bisa menjadi petunjuk tentang kekuatanmu.",icon:"🎨",tag:"KEKUATAN",prompt:"Ceritakan kegiatan yang kamu kuasai atau nikmati dan alasannya."},
 {title:"Hal apa yang membuatmu merasa bangga terhadap diri sendiri?",hint:"Ingat pengalaman saat kamu berusaha, belajar, atau berhasil melewati sesuatu.",icon:"🏆",tag:"KEBANGGAAN",prompt:"Tidak harus prestasi besar—usaha kecil juga layak dibanggakan."},
 {title:"Dalam situasi apa kamu merasa kurang percaya diri?",hint:"Kenali situasinya tanpa menghakimi diri sendiri. Memahami tantangan adalah langkah awal.",icon:"🌦️",tag:"KEBERANIAN",prompt:"Apa yang biasanya kamu rasakan, dan apa yang mungkin bisa membantumu?" },
 {title:"Apa kemampuan yang ingin kamu kembangkan?",hint:"Pilih satu hal yang ingin kamu latih, sedikit demi sedikit.",icon:"🌱",tag:"HARAPAN",prompt:"Bayangkan satu langkah kecil yang bisa kamu lakukan untuk mulai berkembang."}
];
const answers = Array(missions.length).fill("");
let current = 0;
const $ = id => document.getElementById(id);
const intro = $("introScreen"), game = $("gameScreen"), result = $("resultScreen");
function showScreen(screen){[intro,game,result].forEach(s=>s.classList.add("hidden"));screen.classList.remove("hidden");window.scrollTo({top:0,behavior:"smooth"});}
function updateProgress(){const done=answers.filter(a=>a.trim().length>0).length;$("progressBar").style.width=(done/5*100)+"%";$("missionCount").textContent=done+"/5";$("progressText").textContent=done===5?"Semua misi selesai":`Misi ${current+1} dari 5`;}
function renderMission(){
 const m=missions[current];
 $("missionTag").textContent=`MISI 0${current+1} • ${m.tag}`;
 $("missionIcon").textContent=m.icon;$("questionTitle").textContent=m.title;$("questionHint").textContent=m.hint;
 $("answerInput").value=answers[current];$("charCount").textContent=answers[current].length+"/700 karakter";
 $("backBtn").disabled=current===0;$("backBtn").style.opacity=current===0?".45":"1";
 $("nextBtn").innerHTML=current===4?"Lihat Hasil ✦":"Simpan & Lanjut →";
 $("feedback").classList.add("hidden");
 document.querySelectorAll(".map-node").forEach((node,i)=>{node.classList.toggle("active",i===current);node.classList.toggle("done",answers[i].trim().length>0);node.classList.toggle("locked",i>current);});
 updateProgress();
}
$("startBtn").addEventListener("click",()=>{showScreen(game);renderMission();});
$("answerInput").addEventListener("input",e=>{answers[current]=e.target.value;$("charCount").textContent=e.target.value.length+"/700 karakter";updateProgress();});
$("backBtn").addEventListener("click",()=>{if(current>0){answers[current]=$("answerInput").value;current--;renderMission();}});
$("nextBtn").addEventListener("click",()=>{
 answers[current]=$("answerInput").value;
 if(!answers[current].trim()){
   $("feedback").textContent="Kamu boleh menulis jawaban singkat atau melewati pertanyaan ini. Isi jawabanmu jika sudah siap.";
   $("feedback").classList.remove("hidden");return;
 }
 if(current<missions.length-1){current++;renderMission();}
 else showResults();
});
document.querySelectorAll(".map-node").forEach(node=>node.addEventListener("click",()=>{const i=Number(node.dataset.node);if(i<=current){answers[current]=$("answerInput").value;current=i;renderMission();}}));
function showResults(){
 const answered=answers.filter(a=>a.trim()).length;
 const detailed=answers.filter(a=>a.trim().length>=25).length;
 const score=Math.round((answered/5)*70+(detailed/5)*30);
 $("scoreNumber").textContent=score;
 let title,description;
 if(score>=85){title="Penjelajah yang reflektif!";description="Kamu sudah meluangkan waktu untuk mengenali diri. Simpan jurnal ini dan lihat lagi saat kamu ingin mengingat kekuatanmu.";}
 else if(score>=55){title="Langkah awal yang baik!";description="Kamu sudah mulai mengenali dirimu. Kamu bisa kembali melengkapi jawaban kapan pun kamu mau.";}
 else {title="Setiap perjalanan dimulai dari satu langkah.";description="Tidak perlu terburu-buru. Cobalah jawab beberapa pertanyaan dan beri dirimu waktu untuk berpikir.";}
 $("scoreTitle").textContent=title;$("scoreDescription").textContent=description;
 $("answerSummary").innerHTML="";
 missions.forEach((m,i)=>{
   const item=document.createElement("div");item.className="summary-item";
   const heading=document.createElement("strong");heading.textContent=`${i+1}. ${m.title}`;
   const p=document.createElement("p");p.textContent=answers[i].trim()||"Belum diisi.";if(!answers[i].trim())p.className="empty-answer";
   item.append(heading,p);$("answerSummary").append(item);
 });
 $("progressBar").style.width="100%";$("progressText").textContent="Petualangan selesai";showScreen(result);
}
$("downloadBtn").addEventListener("click",()=>{
 const answered=answers.filter(a=>a.trim()).length;
 const textOut=["WHO AM I? — JURNAL PETUALANGAN DIRI","Tanggal: "+new Date().toLocaleDateString("id-ID"),"",`Skor refleksi: ${$("scoreNumber").textContent}/100`,"Catatan: skor menunjukkan kelengkapan refleksi, bukan nilai dirimu.","",...missions.flatMap((m,i)=>[`${i+1}. ${m.title}`,answers[i].trim()||"(Belum diisi)",""]),`Terjawab: ${answered}/5`].join("\n");
 const blob=new Blob([textOut],{type:"text/plain;charset=utf-8"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="jurnal-who-am-i.txt";a.click();URL.revokeObjectURL(url);
});
$("restartBtn").addEventListener("click",()=>{answers.fill("");current=0;showScreen(intro);$("progressBar").style.width="0%";$("progressText").textContent="Persiapan petualangan";});
