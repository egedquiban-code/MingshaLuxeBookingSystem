import {

db

}

from "./firebase.js";



import {


collection,
getDocs


}

from

"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";






const calendar =
document.getElementById("calendar");


const monthTitle =
document.getElementById("monthTitle");





const today =
new Date();



const month =
today.getMonth();


const year =
today.getFullYear();





const monthNames=[

"January",
"February",
"March",
"April",
"May",
"June",
"July",
"August",
"September",
"October",
"November",
"December"

];





monthTitle.innerHTML =

monthNames[month]
+
" "
+
year;





async function loadCalendar(){



let bookings=[];



const snapshot =
await getDocs(
collection(db,"appointments")
);



snapshot.forEach((doc)=>{


const data =
doc.data();



if(
data.bookingStatus
===
"CONFIRMED"
){


bookings.push(data);


}


});





generateCalendar(bookings);



}





function generateCalendar(bookings){



calendar.innerHTML="";



const firstDay =
new Date(
year,
month,
1
).getDay();




const totalDays =
new Date(
year,
month+1,
0
).getDate();





for(
let i=0;
i<firstDay;
i++
){


calendar.innerHTML +=
`
<div></div>
`;


}







for(
let day=1;
day<=totalDays;
day++
){



let dateString =

year+
"-"+
String(month+1)
.padStart(2,"0")
+
"-"+
String(day)
.padStart(2,"0");





let bookingHTML="";





bookings.forEach((booking)=>{



if(
booking.date
===
dateString
){


bookingHTML +=

`
<div class="event">


<strong>
${booking.name}
</strong>


<br>


${booking.service}


<br>


${booking.time}


</div>

`;



}



});








calendar.innerHTML +=

`

<div class="calendar-day">


<h3>
${day}
</h3>


${bookingHTML}


</div>

`;





}



}





loadCalendar();