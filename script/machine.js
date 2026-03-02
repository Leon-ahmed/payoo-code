console.log("Machine Added");

//machine id -> input value
function getValueFromInput(id) {
  const input = document.getElementById(id);
  const value = input.value;
  console.log(id, value);
  return value;
}
//machine -> balance
function getBalance() {
  const balanceElement = document.getElementById("balance");
  const balance = balanceElement.innerText;
  console.log("current balance", Number(balance));
  return Number(balance);
}

// machine value -> set Balance

function setBalance(value) {
  const balanceElement = document.getElementById("balance");
  balanceElement.innerText = value;
}

//machine id > hide all > show id
function showOnly(id) {
  const addmoney = document.getElementById("add-money");
  const cashout = document.getElementById("cashout");
  //   console.log(`add Money- ${addmoney} , Cashpout - ${cashout}`);
  //shobai k hide kore dao
  addmoney.classList.add("hidden");
  cashout.classList.add("hidden");

  //id wala element ta ke tumi show kora
  const selected = document.getElementById(id);
  selected.classList.remove("hidden");
}

// Initialize user data from localStorage
function initializeUserData() {
  const userBalance = localStorage.getItem('userBalance');
  const userName = localStorage.getItem('userName');

  if (userBalance) {
    setBalance(Number(userBalance));
  }

  // Update user name display if element exists
  const userNameElement = document.getElementById("user-name");
  if (userNameElement && userName) {
    userNameElement.innerText = userName;
  }
}

// Check if user is logged in
function checkUserLogin() {
  const userId = localStorage.getItem('userId');
  if (!userId) {
    alert("Please login first");
    window.location.assign("index.html");
    return false;
  }
  return true;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  if (checkUserLogin()) {
    initializeUserData();
  }
});
