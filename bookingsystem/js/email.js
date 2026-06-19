import emailjs from 
"https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";



emailjs.init({

publicKey:

"5Mxt_ye7Ltu2wzE2x"

});





export function sendConfirmationEmail(data){



return emailjs.send(

"YOUR_SERVICE_ID",

"template_booking_confirm",


{


client_name:
data.name,


email:
data.email,


service:
data.service,


date:
data.date,


time:
data.time


}



);



}