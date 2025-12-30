document.getElementById('signInForm').addEventListener('submit', function(event) {
    event.preventDefault();
   
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
  
    if (email && password) {
      alert(`Signed in successfully as ${email}`);
      // Add backend authentication logic here
    } else {
      alert('Please fill in all fields');
    }
  });