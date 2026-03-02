document.getElementById("add-money-btn").addEventListener("click", async function () {
  const API_URL = window.API_URL;
  
  try {
    //1 - bank account get
    const bankAccount = getValueFromInput("add-money-bank");
    if (bankAccount == "Select a Bank") {
      alert("please select a bank");
      return;
    }

    //2 - get bank account number
    const accno = getValueFromInput("add-money-number");
    if (accno.length != 11) {
      alert("invalid account number");
      return;
    }

    //3- get amount
    const amount = getValueFromInput("add-money-amount");
    if (!amount || Number(amount) <= 0) {
      alert("Invalid amount");
      return;
    }

    //4 - get pin for verification
    const pin = getValueFromInput("add-money-pin");
    if (pin.length !== 4) {
      alert("PIN must be 4 digits");
      return;
    }

    // Get userId from localStorage
    const userId = localStorage.getItem('userId');
    if (!userId) {
      alert("Please login first");
      window.location.assign("index.html");
      return;
    }

    //5 - Send request to backend
    const response = await fetch(`${API_URL}/transactions/add-money`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId: parseInt(userId),
        amount: Number(amount)
      })
    });

    const data = await response.json();

    if (response.ok && data.success) {
      alert(`Add Money Success from ${bankAccount}\nat ${new Date().toLocaleString()}`);
      
      // Update balance in UI and localStorage
      const newBalance = data.newBalance;
      setBalance(newBalance);
      localStorage.setItem('userBalance', newBalance);

      // Clear inputs
      document.getElementById("add-money-bank").value = "Select a Bank";
      document.getElementById("add-money-number").value = "";
      document.getElementById("add-money-amount").value = "";
      document.getElementById("add-money-pin").value = "";
    } else {
      alert(data.error || "Add Money Failed");
    }
  } catch (error) {
    console.error('Add Money error:', error);
    alert("Connection error. Make sure the backend server is running");
  }
});
