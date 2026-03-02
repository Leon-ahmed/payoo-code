document.getElementById("login-btn").addEventListener("click", async function () {
  const API_URL = window.API_URL;
  
  //1- get the mobile number input
  const numberInput = document.getElementById("input-number");
  const contactNumber = numberInput.value;

  //2- get the pin input
  const inputPin = document.getElementById("input-pin");
  const pin = inputPin.value;

  //3- Validate inputs
  if (!contactNumber || !pin) {
    alert("Please enter both mobile number and PIN");
    return;
  }

  if (contactNumber.length !== 11) {
    alert("Mobile number must be 11 digits");
    return;
  }

  if (pin.length !== 4) {
    alert("PIN must be 4 digits");
    return;
  }

  //4- Send login request to backend
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        mobile_number: contactNumber,
        pin: pin
      })
    });

    const data = await response.json();

    if (response.ok && data.success) {
      // Store user data in localStorage
      localStorage.setItem('userId', data.user.id);
      localStorage.setItem('userName', data.user.name || contactNumber);
      localStorage.setItem('userBalance', data.user.balance);
      localStorage.setItem('mobileNumber', data.user.mobile_number);

      alert("Login Successful!");
      window.location.assign("home.html");
    } else {
      alert(data.error || "Login Failed");
    }
  } catch (error) {
    console.error('Login error:', error);
    alert("Connection error. Make sure the backend server is running on port 5000");
  }
});
