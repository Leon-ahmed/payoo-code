document.getElementById("cashout-btn").addEventListener("click", async function () {
  const API_URL = window.API_URL;
  
  try {
    //1- get the agent number & validate
    const cashoutNumber = getValueFromInput("cashout-number");
    if (cashoutNumber.length != 11) {
      alert("invalid agent number");
      return;
    }

    //2- get the amount
    const cashoutAmount = getValueFromInput("cashout-amount");
    if (!cashoutAmount || Number(cashoutAmount) <= 0) {
      alert("Invalid amount");
      return;
    }

    //3 - get pin for verification
    const pin = getValueFromInput("cashout-pin");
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

    //4 - Send cashout request to backend
    const response = await fetch(`${API_URL}/transactions/cashout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId: parseInt(userId),
        amount: Number(cashoutAmount)
      })
    });

    const data = await response.json();

    if (response.ok && data.success) {
      alert("Cashout Successful!");
      
      // Update balance in UI and localStorage
      const newBalance = data.newBalance;
      setBalance(newBalance);
      localStorage.setItem('userBalance', newBalance);

      // Clear inputs
      document.getElementById("cashout-number").value = "";
      document.getElementById("cashout-amount").value = "";
      document.getElementById("cashout-pin").value = "";
    } else {
      alert(data.error || "Cashout Failed");
    }
  } catch (error) {
    console.error('Cashout error:', error);
    alert("Connection error. Make sure the backend server is running");
  }
});

// document.getElementById("cashout-btn").addEventListener("click", function () {
//   //1- get the agent number & validate
//   const cashoutNumberInput = document.getElementById("cashout-number");
//   const cashoutNumber = cashoutNumberInput.value;
//   console.log(cashoutNumber);
//   if (cashoutNumber.length != 11) {
//     alert("Invalid Agent Number");
//     return;
//   }

//   //2- get the amount
//   const cashoutAmountInput = document.getElementById("cashout-amount");
//   const cashoutAmount = cashoutAmountInput.value;
//   console.log(cashoutAmount);

//   //3- get the Current Balance
//   const balanceElement = document.getElementById("balance");
//   const balance = balanceElement.innerText;
//   console.log(balance);

//   //4- Calculate new Balance
//   const newBalance = Number(balance) - Number(cashoutAmount);

//   if (newBalance < 0) {
//     alert("Invalid Amount");
//     return;
//   }

//   //5- Get the pin and verify
//   const cashoutPinInput = document.getElementById("cashout-pin");
//   const pin = cashoutPinInput.value;
//   if (pin === "1234") {
//     //5-1 true:: show an alert > set Balance
//     alert("cashout successfull");
//     console.log("new balance", newBalance);
//     balanceElement.innerText = newBalance;
//   } else {
//     //5-2 true:: show an error alert > return
//     alert("invalid pin");
//     return;
//   }
// });
