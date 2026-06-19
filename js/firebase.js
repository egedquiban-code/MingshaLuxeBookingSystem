import { initializeApp } 
from 
"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";


import {

getFirestore

}

from

"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";



import {


getStorage


}

from

"https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";





const firebaseConfig = {


apiKey:
"AIzaSyDqxPvIzg8OrYycvvx-a4uW1oHLMRWzvok",


authDomain:
"mingsha-luxe-booking-system.firebaseapp.com",


projectId:
"mingsha-luxe-booking-system",


storageBucket:
"mingsha-luxe-booking-system.firebasestorage.app",


messagingSenderId:
"164239603207",


appId:
"1:164239603207:web:a57874eca9d7e65a1d5ca2",


measurementId:
"G-6F0KMV4KCC"

};



const app = initializeApp(firebaseConfig);



export const db = getFirestore(app);


export const storage = getStorage(app);
