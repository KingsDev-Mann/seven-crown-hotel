(function(){
  const rooms=[
    {name:'Deluxe Room',price:25000,capacity:2,image:'image/room1.jpg',tag:'City comfort'},
    {name:'Executive Suite',price:45000,capacity:3,image:'image/room2.jpg',tag:'Business luxury'},
    {name:'Presidential Suite',price:120000,capacity:4,image:'image/room3.jpg',tag:'Signature stay'},
    {name:'VIP Residence',price:200000,capacity:6,image:'image/room3.jpg',tag:'Private experience'}
  ];
  const services=[
    ['airport','Airport pickup',15000],['breakfast','Breakfast package',8000],['spa','Spa treatment',30000],['late','Late checkout',10000],['dining','Private dining',25000],['event','Event/conference access',50000]
  ];
  function money(n){return '₦'+Number(n).toLocaleString();}
  function getBookings(){return JSON.parse(localStorage.getItem('hotelBookings')||'[]');}
  function saveBookings(x){localStorage.setItem('hotelBookings',JSON.stringify(x));}
  function getReviews(){return JSON.parse(localStorage.getItem('hotelReviews')||'[]');}
  window.HotelPlatform={rooms,services,money,getBookings,saveBookings,getReviews};

  document.addEventListener('DOMContentLoaded',function(){
    const today=new Date().toISOString().slice(0,10);
    const checkIn=document.querySelector('#checkIn');
    const checkOut=document.querySelector('#checkOut');
    if(checkIn){checkIn.min=today;checkIn.value=today;}
    if(checkOut){checkOut.min=today;}
    const roomGrid=document.querySelector('[data-room-options]');
    if(roomGrid){roomGrid.innerHTML=rooms.map((r,i)=>`<div class="col-md-3"><div class="room-option ${i===0?'selected':''}" data-room="${r.name}" data-price="${r.price}"><img src="${r.image}" class="w-100" alt="${r.name}"><div class="p-3"><div class="small text-muted">${r.tag}</div><h5 class="mb-1">${r.name}</h5><p class="small text-muted">Up to ${r.capacity} guests</p><strong>${money(r.price)} / night</strong></div></div></div>`).join('');
      roomGrid.querySelectorAll('.room-option').forEach(card=>card.addEventListener('click',()=>{roomGrid.querySelectorAll('.room-option').forEach(x=>x.classList.remove('selected'));card.classList.add('selected');document.querySelector('#selectedRoom').value=card.dataset.room;updateTotal();}));
    }
    const serviceGrid=document.querySelector('[data-service-options]');
    if(serviceGrid){serviceGrid.innerHTML=services.map(s=>`<label class="service-chip d-flex gap-2 align-items-center"><input type="checkbox" name="services" value="${s[0]}" data-price="${s[2]}"> <span>${s[1]} <small class="text-muted">(+${money(s[2])})</small></span></label>`).join('');serviceGrid.querySelectorAll('input').forEach(x=>x.addEventListener('change',updateTotal));}
    function updateTotal(){const room=document.querySelector('#selectedRoom');const selected=rooms.find(x=>x.name===(room&&room.value))||rooms[0];const add=[...document.querySelectorAll('input[name=services]:checked')].reduce((a,x)=>a+Number(x.dataset.price),0);const nights=Math.max(1,Math.round((new Date(document.querySelector('#checkOut')?.value)-new Date(document.querySelector('#checkIn')?.value))/86400000)||1);const total=(selected.price+add)*nights;const out=document.querySelector('[data-total]');if(out)out.textContent=money(total);}
    document.querySelectorAll('#checkIn,#checkOut').forEach(x=>x.addEventListener('change',updateTotal));
    const form=document.querySelector('#bookingForm');
    if(form)form.addEventListener('submit',function(e){e.preventDefault();const data=new FormData(form);if(!data.get('checkIn')||!data.get('checkOut')||new Date(data.get('checkOut'))<=new Date(data.get('checkIn'))){alert('Please choose a checkout date after check-in.');return;}const booking={id:'7C-'+Date.now().toString().slice(-6),guest:data.get('guest'),email:data.get('email'),phone:data.get('phone'),address:data.get('address'),room:data.get('room'),checkIn:data.get('checkIn'),checkOut:data.get('checkOut'),guests:data.get('guests'),services:[...form.querySelectorAll('input[name=services]:checked')].map(x=>x.value),status:'pending',createdAt:new Date().toISOString()};const bookings=getBookings();bookings.unshift(booking);saveBookings(bookings);localStorage.setItem('hotelLastBooking',JSON.stringify(booking));window.location.href='account.html?confirmed='+booking.id;});
  });
})();
