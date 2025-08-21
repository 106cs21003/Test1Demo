document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();
  
    // Example validation (you can add real credentials if needed)
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
  
    if(username && password){
      // Redirect to success page
      window.location.href = "succes.html";
    } else {
      alert("Please enter username and password!");
    }
  });