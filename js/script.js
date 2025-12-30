document.getElementById("signup-form").addEventListener("submit", function (event) {
    event.preventDefault(); 
  
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const dob = document.getElementById("dob").value;
    const address = document.getElementById("address").value.trim();
  

    if (!username || !email || !password || !phone || !dob) {
      alert("All fields are required!");
      return;
    }
  
    alert("Sign-Up Successful!");
  });