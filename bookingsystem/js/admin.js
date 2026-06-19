import {

db

}

from "./firebase.js";

import {

sendConfirmationEmail

}

from "./email.js";

import {


collection,
getDocs,
doc,
updateDoc


}

from

"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";





const bookingList =
document.getElementById("bookingList");





async function loadBookings(){


const querySnapshot =
await getDocs(
collection(db,"appointments")
);



bookingList.innerHTML="";




querySnapshot.forEach((item)=>{


const data =
item.data();



if(
data.bookingStatus ===
"Pending Approval"
){



bookingList.innerHTML += `


<div class="card">


<h3>
${data.name}
</h3>



<p>
💅 ${data.service}
</p>


<p>
📅 ${data.date}
</p>


<p>
⏰ ${data.time}
</p>


<p>
📞 ${data.phone}
</p>


<p>
📧 ${data.email}
</p>




<a href="${data.receipt}"
target="_blank">

View Payment Receipt

</a>




<br><br>



<button
onclick="
approveBooking(

'${item.id}',

'${data.email}',

'${data.name}',

'${data.service}',

'${data.date}',

'${data.time}'

)
">

APPROVE

</button>



<br><br>



<button

onclick="
rejectBooking('${item.id}')
">

REJECT

</button>



</div>



`;



}



});



}



loadBookings();





window.approveBooking =
async function(
id,
email,
name,
service,
date,
time
){



await updateDoc(

doc(
db,
"appointments",
id
),

{

bookingStatus:
"CONFIRMED",

paymentStatus:
"PAID"

}

);




// SEND EMAIL TO CLIENT

await sendConfirmationEmail({

name:name,

email:email,

service:service,

date:date,

time:time

});




alert(

"Booking confirmed and email sent to client 💗"

);



location.reload();


};






window.rejectBooking =
async function(id){



await updateDoc(

doc(db,
"appointments",
id),

{


bookingStatus:
"REJECTED"


}


);



alert(
"Booking rejected"
);



location.reload();


};