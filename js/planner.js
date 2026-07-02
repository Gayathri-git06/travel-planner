async function recommendTrip(){

const budget=document.getElementById("budget").value;

const type=document.getElementById("type").value;

const days=parseInt(document.getElementById("days").value);

const response=await fetch("dataset/destinations.json");

const places=await response.json();

const match=places.find(place=>

place.budget===budget &&

place.type===type &&

place.days===days

);

if(match){

document.getElementById("result").innerHTML=`

<h2>Recommended Destination</h2>

<h3>${match.place}</h3>

<p><b>Trip Type :</b> ${match.type}</p>

<p><b>Estimated Budget :</b> ₹${match.cost}</p>

<p><b>Suggested Hotel :</b> ${match.hotel}</p>

<p><b>Duration :</b> ${match.days} Days</p>

`;

}

else{

document.getElementById("result").innerHTML=

"<h3>No matching destination found. Try another option.</h3>";

}

}