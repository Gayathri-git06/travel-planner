async function searchTransport(){

const city=document.getElementById("city").value;

const type=document.getElementById("type").value;

const response=await fetch("dataset/transport.json");

const transport=await response.json();

let html="";

const result=transport.filter(item=>

item.city===city && item.type===type

);

if(result.length==0){

document.getElementById("transportResult").innerHTML="<h3>No Transport Available</h3>";

return;

}

result.forEach(item=>{

html+=`

<div class="hotel-card">

<h2>${item.type}</h2>

<p><b>City :</b> ${item.city}</p>

<p><b>Operator :</b> ${item.operator}</p>

<p><b>Fare :</b> ₹${item.price}</p>

<p><b>Available Seats :</b> ${item.seats}</p>

<button onclick="book('${item.type}','${item.operator}')">

Book Now

</button>

</div>

`;

});

document.getElementById("transportResult").innerHTML=html;

}

function book(type,operator){

alert("Booking Confirmed!\n\nTransport : "+type+"\nOperator : "+operator);

}