 // script.js
document.addEventListener('DOMContentLoaded', () => {
   const form = document.getElementById('contact-form');
 
   form.addEventListener('submit', (event) => {
     event.preventDefault(); // Prevent form from refreshing the page
 
     // Validate the form (optional)
     const name = document.getElementById('name').value.trim();
     const email = document.getElementById('email').value.trim();
     const message = document.getElementById('message').value.trim();
 
     if (!name || !email || !message) {
       Swal.fire({
         icon: 'warning',
         title: 'Oops...',
         text: 'Please fill out all fields!',
       });
       return;
     }
 
     // Show success notification using SweetAlert
     Swal.fire({
       icon: 'success',
       title: 'Thank You!',
       text: 'Your message has been sent successfully. Stay Drippy, ENJOY! 😘',
       confirmButtonText: 'Close',
     });
 
     // Clear the form fields
     form.reset();
   });
 });
 
 