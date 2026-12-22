const seed = [
  {id:1,name:'Артём Власов',district:'Центральный район',service:'both',rating:4.9,price:900,experience:8,description:'Стиральные машины и холодильники. Запчасти с собой.',image:'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80'},
  {id:2,name:'Евгений Ким',district:'Восточный район',service:'washers',rating:4.8,price:700,experience:6,description:'Бережный ремонт стиральных машин всех популярных марок.',image:'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80'},
  {id:3,name:'Марина Соколова',district:'Ленинский район',service:'fridges',rating:4.9,price:1000,experience:11,description:'Специалист по холодильникам. Диагностика на дому.',image:'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80'},
  {id:4,name:'Дмитрий Орлов',district:'Калининский район',service:'washers',rating:4.7,price:650,experience:5,description:'Выезд в день обращения. Ремонт без лишних работ.',image:'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80'},
  {id:5,name:'Александр Руденко',district:'Центральный район',service:'both',rating:4.8,price:800,experience:9,description:'Работаю с техникой LG, Samsung, Bosch, Indesit.',image:'https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&w=800&q=80'},
  {id:6,name:'Олег Фёдоров',district:'Восточный район',service:'washers',rating:4.6,price:600,experience:4,description:'Срочный выезд и честная диагностика неисправности.',image:'https://images.unsplash.com/photo-1581579185169-4c7f5b77f3a5?auto=format&fit=crop&w=800&q=80'}
];
let cards = JSON.parse(localStorage.getItem('masterdom_cards') || 'null') || seed;
let currentFilter = 'all';
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

function save(){ localStorage.setItem('masterdom_cards', JSON.stringify(cards)); }
function serviceText(service){ return service === 'washers' ? 'Стиральные машины' : service === 'fridges' ? 'Холодильники' : 'Стиральные машины и холодильники'; }
function imageFor(card){ return card.image || 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80'; }
function render(){
  const list = cards.filter(c => currentFilter === 'all' || c.service === currentFilter || c.service === 'both');
  $('#cards').innerHTML = list.map(c => `<article class="card" data-id="${c.id}">
    <div class="card-photo" style="background-image:url('${imageFor(c)}')"><span class="verified">✓ Проверенный мастер</span><span class="available"><i></i> Свободен сегодня</span></div>
    <div class="card-body"><div class="card-top"><div><h3>${escapeHtml(c.name)}</h3><div class="district">⌖ ${escapeHtml(c.district)}</div></div><div class="rating"><span>★</span> ${Number(c.rating).toFixed(1)}</div></div>
      <p class="card-desc">${escapeHtml(c.description)}</p><div class="card-bottom"><div class="card-price">от ${Number(c.price).toLocaleString('ru-RU')} ₽ <small>· выезд</small></div><div class="card-meta"><b>${c.experience} лет</b><br />опыта</div></div>
      <div class="card-actions"><a class="button primary" href="#request">Оставить заявку <span>↗</span></a><button class="button edit-btn" data-edit="${c.id}">Изменить</button><button class="button delete-btn" data-delete="${c.id}">Удалить</button></div>
    </div></article>`).join('');
  $('#emptyState').style.display = list.length ? 'none' : 'block';
  $('#countAll').textContent = cards.length;
  $('#countWashers').textContent = cards.filter(c=>c.service==='washers'||c.service==='both').length;
  $('#countFridges').textContent = cards.filter(c=>c.service==='fridges'||c.service==='both').length;
  $$('#cards [data-edit]').forEach(b=>b.addEventListener('click',()=>openEditor(cards.find(c=>c.id==b.dataset.edit))));
  $$('#cards [data-delete]').forEach(b=>b.addEventListener('click',()=>deleteCard(Number(b.dataset.delete))));
}
function escapeHtml(v){ return String(v ?? '').replace(/[&<>'"]/g, x=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[x])); }
function openModal(id){ $('#'+id).classList.add('open'); }
function closeModal(id){ $('#'+id).classList.remove('open'); }
function toast(text){ const el=$('#toast'); el.textContent=text; el.classList.add('show'); setTimeout(()=>el.classList.remove('show'),2500); }
function openEditor(card){ const f=$('#cardForm'); f.reset(); f.id.value=card.id; f.name.value=card.name; f.district.value=card.district; f.service.value=card.service; f.rating.value=card.rating; f.price.value=card.price; f.experience.value=card.experience; f.description.value=card.description; f.image.value=card.image || ''; $('#editorTitle').textContent='Редактировать карточку'; openModal('editorModal'); }
function deleteCard(id){ if(!confirm('Удалить карточку мастера?')) return; cards=cards.filter(c=>c.id!==id); save(); render(); toast('Карточка удалена'); }

function normalizePhone(value){
  const digits = String(value).replace(/\D/g,'').replace(/^8/,'7').slice(0,11);
  if (!digits) return '';
  const d = digits[0] === '7' ? digits.slice(1) : digits;
  let out = '+7';
  if (d.length) out += ' (' + d.slice(0,3);
  if (d.length >= 3) out += ')';
  if (d.length > 3) out += ' ' + d.slice(3,6);
  if (d.length > 6) out += '-' + d.slice(6,8);
  if (d.length > 8) out += '-' + d.slice(8,10);
  return out;
}

$('#adminEntry').addEventListener('click',()=>openModal('loginModal'));
$$('[data-close]').forEach(b=>b.addEventListener('click',()=>closeModal(b.dataset.close)));
$$('.modal-backdrop').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)m.classList.remove('open')}));
$('#loginForm').addEventListener('submit',e=>{e.preventDefault(); if($('#adminPassword').value==='admin123'){closeModal('loginModal'); document.body.classList.add('admin-active'); $('#adminBar').style.display='flex'; toast('Режим редактирования включён');}else $('#loginError').style.display='block';});
$('#logout').addEventListener('click',()=>{document.body.classList.remove('admin-active');$('#adminBar').style.display='none';toast('Вы вышли из редактора')});
$('#addCard').addEventListener('click',()=>{ const f=$('#cardForm'); f.reset(); f.id.value=''; $('#editorTitle').textContent='Добавить карточку'; openModal('editorModal'); });
$('#cardForm').addEventListener('submit',e=>{e.preventDefault(); const f=new FormData(e.target); const data={id:f.get('id')?Number(f.get('id')):Date.now(),name:f.get('name'),district:f.get('district'),service:f.get('service'),rating:Number(f.get('rating')),price:Number(f.get('price')),experience:Number(f.get('experience')),description:f.get('description'),image:f.get('image')}; const ix=cards.findIndex(c=>c.id===data.id); if(ix>-1) cards[ix]=data; else cards.unshift(data); save(); render(); closeModal('editorModal'); toast(ix>-1?'Карточка сохранена':'Карточка добавлена'); });
$$('.filter').forEach(b=>b.addEventListener('click',()=>{$$('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');currentFilter=b.dataset.filter;render()}));
$('#sortButton').addEventListener('click',()=>{cards.sort((a,b)=>b.rating-a.rating);save();render();toast('Сортировка обновлена')});
const phoneInput = document.querySelector('#leadForm input[name="phone"]');
phoneInput.addEventListener('input',e=>{e.target.value=normalizePhone(e.target.value)});
$('#leadForm').addEventListener('submit',e=>{
  e.preventDefault();
  const form = e.target;
  const data = Object.fromEntries(new FormData(form).entries());
  const phoneDigits = String(data.phone || '').replace(/\D/g,'');
  if (phoneDigits.length < 11) { toast('Проверьте номер телефона'); phoneInput.focus(); return; }
  const leads = JSON.parse(localStorage.getItem('masterdom_leads') || '[]');
  leads.push({...data, createdAt:new Date().toISOString(), status:'new'});
  localStorage.setItem('masterdom_leads', JSON.stringify(leads));
  form.reset();
  toast('Заявка принята. Мы свяжемся с вами в рабочее время.');
});
$('#loadMore').addEventListener('click',()=>document.querySelector('#request').scrollIntoView({behavior:'smooth'}));
$('#menuToggle').addEventListener('click',()=>{const nav=document.querySelector('.nav'); nav.classList.toggle('mobile-open'); $('#menuToggle').setAttribute('aria-expanded',nav.classList.contains('mobile-open'));});
$$('.nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.nav').classList.remove('mobile-open')));
$$('.service-chips a').forEach(a=>a.addEventListener('click',()=>{const value=a.dataset.service; const comment=document.querySelector('#leadForm textarea[name="comment"]'); if(comment) comment.value=value + (value.endsWith('?')?'':' — '); setTimeout(()=>document.querySelector('#request input[name="name"]').focus(),150)}));
$$('[data-open-privacy]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openModal('privacy')}));
render();
