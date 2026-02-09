document.getElementById('contact-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();
    const responseDiv = document.getElementById('contact-response');
  
    if (!name || !email || !message) {
      responseDiv.textContent = "Please fill all fields.";
      responseDiv.style.color = "red";
      return;
    }
  
    // Simulate sending
    responseDiv.textContent = "Sending message...";
    responseDiv.style.color = "black";
  
    setTimeout(() => {
      responseDiv.textContent = "Thank you, ${name}! Your message has been sent.";
      responseDiv.style.color = "green";
      document.getElementById('contact-form').reset();
    }, 1200);
  });