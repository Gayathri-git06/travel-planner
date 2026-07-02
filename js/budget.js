function calculateBudget(){

let days=parseInt(document.getElementById("days").value);

let hotel=parseFloat(document.getElementById("hotel").value);

let food=parseFloat(document.getElementById("food").value);

let transport=parseFloat(document.getElementById("transport").value);

if(isNaN(days)||isNaN(hotel)||isNaN(food)||isNaN(transport)){

alert("Please fill all fields.");

return;

}

let hotelTotal=hotel*days;

let foodTotal=food*days;

let grandTotal=hotelTotal+foodTotal+transport;

document.getElementById("output").innerHTML=`

<h2>Budget Summary</h2>

<p>Hotel Cost : ₹${hotelTotal}</p>

<p>Food Cost : ₹${foodTotal}</p>

<p>Transport Cost : ₹${transport}</p>

<hr>

<h2>Total Budget : ₹${grandTotal}</h2>

`;

let history=JSON.parse(localStorage.getItem("budgetHistory"))||[];

history.push({

days,

hotel,

food,

transport,

total:grandTotal

});

localStorage.setItem("budgetHistory",JSON.stringify(history));

}