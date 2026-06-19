import { db, storage } from "./firebase.js";

import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

const form = document.getElementById("bookingForm");
const modal = document.getElementById("paymentModal");
const submitPaymentBtn = document.getElementById("submitPayment");

let bookingData = {};

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const serviceValue = document.getElementById("service").value;
  const service = serviceValue.split("|")[0];
  const price = serviceValue.split("|")[1];

  bookingData = {
    name: document.getElementById("name").value,
    phone: document.getElementById("phone").value,
    email: document.getElementById("email").value,
    service,
    price,
    date: document.getElementById("date").value,
    time: document.getElementById("time").value,
    paymentStatus: "Pending Review",
    bookingStatus: "Pending Approval",
    createdAt: serverTimestamp(),
  };

  modal.style.display = "flex";
});

if (submitPaymentBtn) {
  submitPaymentBtn.addEventListener("click", async () => {
    try {
      const file = document.getElementById("receipt").files[0];

      if (!file) {
        alert("Please upload payment receipt");
        return;
      }

      const storageRef = ref(storage, "receipts/" + Date.now() + "_" + file.name);
      await uploadBytes(storageRef, file);
      const receiptURL = await getDownloadURL(storageRef);

      bookingData.receipt = receiptURL;

      // Keep status as pending so admin can review and confirm payment
      bookingData.paymentStatus = "Pending Review";
      bookingData.bookingStatus = "Pending Approval";

      await addDoc(collection(db, "appointments"), bookingData);

      alert("Receipt uploaded. Your booking is pending review. You will be notified once payment is confirmed.");

      modal.style.display = "none";
      location.reload();
    } catch (err) {
      console.error(err);
      alert("There was an error uploading your receipt. Please try again.");
    }
  });
} else {
  console.warn("Submit Payment button not found in the DOM.");
}
