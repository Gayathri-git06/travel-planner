async function searchHotels(){

const city=document.getElementById("city").value;

const budget=parseInt(document.getElementById("price").value);

const response=await fetch("./dataset/hotels.json");

const hotels=await response.json();

let result="";

const filtered=hotels.filter(hotel=>

hotel.city===city && hotel.price<=budget

);

if(filtered.length===0){

document.getElementById("hotelList").innerHTML=

"<h3>No Hotels Found</h3>";

return;

}

if (isNaN(budget)) {
    alert("Please enter your maximum budget.");
    return;
}

filtered.forEach(hotel=>{

result+=`

<div class="hotel-card">

<img src="${hotel.image}">

<h2>${hotel.name}</h2>

<p><b>City :</b> ${hotel.city}</p>

<p><b>Price :</b> ₹${hotel.price}/Night</p>

<p><b>Rating :</b> ⭐${hotel.rating}</p>

<button onclick="bookHotel('${hotel.name}')">

Book Now

</button>

</div>

`;

});

document.getElementById("hotelList").innerHTML=result;

}

function bookHotel(name){

alert("Booking Confirmed for "+name);

}