
(function(){
const grid=document.getElementById('cmsLessonGrid');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
fetch('content/lessons.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{
const lessons=Array.isArray(data.lessons)?data.lessons:[];
if(!lessons.length){grid.innerHTML='<p>Одоогоор шинэ хичээл нэмээгүй байна. Өмнөх хичээлүүд хэвээрээ.</p>';return}
lessons.forEach(l=>{const card=document.createElement('article');card.className='cms-card';
const qs=Array.isArray(l.questions)?l.questions:[];
card.innerHTML='<small>'+esc(l.subject)+'</small><h3>'+esc(l.title)+'</h3>'+(l.image?'<img alt="Хичээлийн зураг" src="'+esc(l.image)+'">':'')+'<p>'+esc(l.description).replace(/\n/g,'<br>')+'</p>'+(qs.length?'<details><summary>🧠 Тест ажиллах ('+qs.length+')</summary><div class="qarea"></div></details>':'');
const area=card.querySelector('.qarea');if(area){qs.forEach((q,i)=>{const box=document.createElement('div');box.style.margin='12px 0';box.innerHTML='<b>'+(i+1)+'. '+esc(q.question)+'</b>'+['a','b','c','d'].map(k=>'<label><input type="radio" name="q'+i+'-'+lessons.indexOf(l)+'" value="'+k.toUpperCase()+'"> '+k.toUpperCase()+'. '+esc(q[k])+'</label>').join('')+'<button type="button">Шалгах</button> <span class="feedback" aria-live="polite"></span>';box.querySelector('button').addEventListener('click',()=>{const sel=box.querySelector('input:checked');box.querySelector('.feedback').textContent=!sel?'Хариулт сонгоно уу':sel.value===q.answer?'✅ Зөв!':'❌ Дахин оролдоорой';});area.append(box)})}grid.append(card)});
}).catch(()=>{grid.innerHTML='<p>Хичээлийн өгөгдлийг уншихын тулд сайтыг сервер дээр байршуулна.</p>'});
})();
