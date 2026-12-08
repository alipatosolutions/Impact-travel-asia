import { formatPeso as currency, openBooking } from './booking-demo.js';

const images={carCity:'/assets/car-city.jpg',carFamily:'/assets/car-family.jpg',carCruiser:'/assets/car-cruiser.jpg',condoBedroom:'/assets/condo-bedroom.jpg',condoKitchen:'/assets/condo-kitchen.jpg',condoRoom:'/assets/condo-room.jpg',motoScooter:'/assets/moto-scooter.jpg',motoCoastal:'/assets/moto-coastal.jpg',motoIsland:'/assets/moto-island.jpg',cebuCity:'/assets/cebu-city.jpg',cebuFalls:'/assets/cebu-kawasan.jpg',cebuOslob:'/assets/cebu-oslob.jpg',cebuIsland:'/assets/cebu-island-hopping.jpg'};
const inventory={cars:[['Compact City Hatchback','Cebu','Hatchback · Self-drive · Automatic',1800,'day','carCity'],['Family MPV Road Trip','Cebu','7-seater MPV · With driver · A/C',3500,'day','carFamily'],['Cebu Sedan Cruiser','Cebu','Sedan · Self-drive · Automatic',2200,'day','carCruiser']],condos:[['Your Cozy City Escape','Cebu','Horizon 101 · Studio · Wi-Fi & A/C',2200,'night','condoBedroom'],['Cebu Weekend Stay','Cebu','Horizon 101 · 1-Bedroom · City view',3200,'night','condoRoom'],['A Longer Cebu Escape','Cebu','Horizon 101 · 1-Bedroom · Kitchenette & extended stays',4500,'night','condoKitchen']],motorcycles:[['Easy City Scooter','Cebu','125cc · 2 riders · Automatic',500,'day','motoScooter'],['Coastal Explorer','Cebu','155cc · 2 riders · Automatic',750,'day','motoCoastal'],['South Cebu on Two Wheels','Cebu','125cc · 2 riders · Automatic',550,'day','motoIsland']],tours:[['Cebu City & Highlands Heritage Tour','Cebu','Half day · 6–8 hrs · Private tour · Driver-guide',1500,'person','cebuCity',2],['Moalboal & Kawasan Canyoneering','Cebu','Full day · 10–12 hrs · Group tour · Gear & lunch',2900,'person','cebuFalls'],['Oslob Whale Shark & Tumalog Falls','Cebu','Full day · 10–12 hrs · Private tour · Cebu pickup',3200,'person','cebuOslob',2]]};
const titles={all:'Explore all Cebu services.',cars:'Car rentals in Cebu.',condos:'Condo stays in Cebu.',motorcycles:'Motorcycle rentals in Cebu.',tours:'Cebu tourist services.'};
const categoryMeta={cars:{eyebrow:'CEBU CAR RENTALS',title:'Car rentals',subtitle:'Self-drive and with-driver vehicles across Cebu.',label:'CAR RENTAL'},condos:{eyebrow:'CEBU CONDO STAYS',title:'Condo stays',subtitle:'Cozy city stays in Cebu — ask about Horizon 101 units.',label:'CONDO STAY'},motorcycles:{eyebrow:'CEBU MOTORCYCLE RENTALS',title:'Motorcycle rentals',subtitle:'Automatic scooters for city rides and coastal Cebu routes.',label:'MOTORCYCLE'},tours:{eyebrow:'CEBU TOURIST SERVICES',title:'Cebu tours & packages',subtitle:'Guided city heritage, waterfalls, and South Cebu day trips.',label:'CEBU TOUR'}};
let current='all';let filtered=false;
const $=id=>document.getElementById(id);
function getCategories(){if(current!=='all')return [current];if(filtered&&$('preference').value!=='All services'){const map={Cars:'cars',Condos:'condos',Motorcycles:'motorcycles',Tours:'tours'};return [map[$('preference').value]];}return ['cars','condos','motorcycles','tours'];}
function filterItems(cat){let items=inventory[cat].filter(x=>!filtered||$('destination').value==='all'||x[1]===$('destination').value);if(filtered&&cat==='cars'&&current==='cars'&&$('preference').value!=='Any car') items=items.filter(x=>x[2].includes($('preference').value));if(filtered&&cat==='tours'&&current==='tours'&&$('preference').value!=='Any experience') items=items.filter(x=>x[2].toLowerCase().includes($('preference').value.toLowerCase()));return items;}
function render(){ $('offers-title').textContent=titles[current];const container=$('offer-sections');container.replaceChildren();let total=0;getCategories().forEach(cat=>{const items=filterItems(cat);if(!items.length)return;total+=items.length;const meta=categoryMeta[cat];const block=document.createElement('div');block.className='offer-category';block.id=`offers-${cat}`;block.innerHTML=`<div class="offer-category-head"><div><div class="eyebrow">${meta.eyebrow}</div><h3>${meta.title}</h3><p>${meta.subtitle}</p></div><span class="category-count">${items.length} option${items.length===1?'':'s'}</span></div><div class="offer-grid"></div>`;const grid=block.querySelector('.offer-grid');items.forEach((item,idx)=>{const card=document.createElement('article');card.className='offer';card.style.animationDelay=`${idx*65}ms`;card.innerHTML=`<img src="${images[item[5]]}" alt="${cat==='condos'?'Modern Southeast Asian condo interior for '+item[0]:cat==='tours'?(item[5]==='cebuFalls'?'Kawasan Falls in Badian, Cebu':'Magellan’s Cross in Cebu City'):cat==='cars'?'Southeast Asian rental car in Cebu for '+item[0]:'Southeast Asian rental scooter in Cebu for '+item[0]}" loading="lazy"><div class="offer-body"><div class="eyebrow">${item[1]} · ${meta.label}</div><h3>${item[0]}</h3><p class="meta">${item[2]}</p><div class="offer-foot"><div class="price">${currency(item[3])} <small>/ ${item[4]}</small></div><button type="button">Book now</button></div></div>`;const bookButton=card.querySelector('button');bookButton.setAttribute('aria-label',`Book now: ${item[0]}`);bookButton.onclick=()=>bookInventoryItem(item);grid.append(card)});container.append(block);});$('results-note').textContent=filtered?(total?`${total} matching option${total===1?'':'s'} in Cebu. Choose an offer to preview your booking.`:'No options match this selection. Try another preference, or contact us on Facebook for a custom request.'):'';}
function choose(service,scroll=false){current=service;filtered=false;document.querySelectorAll('.tabs button').forEach(b=>{b.classList.toggle('active',b.dataset.service===service);b.setAttribute('aria-selected',String(b.dataset.service===service))});const names={all:['Service preference','All services','Cars','Condos','Motorcycles','Tours'],cars:['Ride preference','Any car','Self-drive','With driver'],condos:['Stay preference','Any condo','Studio','1–2 bedrooms'],motorcycles:['Ride preference','Any motorcycle','Automatic scooter','Motorcycle'],tours:['Tour preference','Any experience','Private tour','Group tour']};$('destination').replaceChildren(new Option('Cebu','Cebu'));$('destination').value='Cebu';const p=names[service];$('type-label').firstChild.textContent=p[0];$('preference').replaceChildren(...p.slice(1).map(v=>new Option(v,v)));$('offer-photo-note').textContent=service==='all'?'Choose an offer to try the booking demo. Send an inquiry to check availability and confirm current rates.':service==='condos'?'Condo stays at Horizon 101 along Mango Avenue, Cebu City. Message us to confirm your preferred unit and check-in dates.':service==='cars'?'Car rentals are available across Cebu. Confirm pickup point, schedule, and booking details by inquiry.':service==='tours'?'Tourist services are available across Cebu. See full tour packages & add-on rates below, and confirm your dates by inquiry.':'Motorcycle rentals are available across Cebu. Confirm helmet inclusions, pickup timing, and booking details by inquiry.';render();if(scroll)$('offers').scrollIntoView({behavior:'smooth'})}
document.querySelectorAll('[data-service]').forEach(b=>b.onclick=()=>choose(b.dataset.service,!b.closest('.tabs')));document.querySelectorAll('[data-destination]').forEach(b=>b.onclick=()=>{choose('tours');$('destination').value='Cebu';$('booking').scrollIntoView({behavior:'smooth'});$('start').focus({preventScroll:true})});
const today=new Date();today.setMinutes(today.getMinutes()-today.getTimezoneOffset());const min=today.toISOString().slice(0,10);$('start').min=min;$('end').min=min;$('start').onchange=()=>{$('end').min=$('start').value||min;if($('end').value<$('start').value)$('end').value=$('start').value;};
$('trip-form').onsubmit=e=>{e.preventDefault();if($('end').value<$('start').value){$('form-error').textContent='Please choose an end date on or after your start date.';return;}$('form-error').textContent='';filtered=true;render();$('offers').scrollIntoView({behavior:'smooth'})};
function bookInventoryItem([title, location, description, price, unit, imageKey, minTravelers]) {
  bookOffer({ title, location, description, price, unit, image: images[imageKey], minTravelers });
}

function bookOffer(offer) {
  openBooking(
    offer,
    {
      earliestDate: min,
      startDate: $('start').value,
      endDate: $('end').value,
      travelers: Number($('guests').value),
    },
    (trip) => openInquiry(offer, trip),
  );
}

document.querySelectorAll('.package-btn').forEach((button) => {
  button.onclick = () => {
    const { package: title, meta: description, price, unit, minTravelers } = button.dataset;
    const image = button.closest('.package-card').querySelector('.package-photo').getAttribute('src');
    bookOffer({
      title,
      location: 'Cebu',
      description,
      price: Number(price),
      unit,
      image,
      minTravelers: Number(minTravelers ?? 1),
    });
  };
});

function openInquiry({ title, location, description, price, unit }, trip) {
  const range = trip.endDate ? ` to ${trip.endDate}` : '';
  const travelDates = trip.startDate ? ` My preferred travel date${range ? 's are' : ' is'} ${trip.startDate}${range}.` : '';
  const group = trip.travelers ? ` We are ${trip.travelers}.` : '';
  $('inquiry-title').textContent = title;
  $('inquiry-description').textContent = `${location} · ${description}`;
  $('inquiry-price').textContent = `${currency(price)} / ${unit}`;
  $('inquiry-text').value = `Hello! I’m interested in ${title} in ${location}.${travelDates}${group} Could you confirm availability, total price, and booking details?`;
  $('copy-status').textContent = '';
  $('inquiry').showModal();
}
$('copy-inquiry').onclick=async()=>{try{await navigator.clipboard.writeText($('inquiry-text').value);$('copy-status').textContent='Copied! Open Facebook and paste your inquiry to send it.';}catch{$('inquiry-text').select();$('copy-status').textContent='Select and copy the inquiry, then paste it into Facebook.';}};$('inquiry').querySelector('.close').onclick=()=>$('inquiry').close();$('inquiry').addEventListener('click',e=>{if(e.target===$('inquiry')){const r=$('inquiry').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('inquiry').close()}});$('year').textContent=new Date().getFullYear();render();
