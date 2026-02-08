let orders = [];

function placeOrder() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const district = document.getElementById("district").value;
  const area = document.getElementById("area").value.trim();
  const item = document.getElementById("item").value;
  
 
  if (!name || !email || !phone || !district || !area || !item) {
    alert("Please fill all fields correctly.");
    return;
  }
  
  if (!email.includes("@")) {
    alert("Invalid email address.");
    return;
  }
  
  if (phone.length < 8) {
    alert("Invalid phone number.");
    return;
  }
  


  const order = { name, email, phone, district, area, item, minutes };
  orders.push(order);
  
  displayOrders();
  document.querySelector("form").reset();
}


function displayOrders() {
  const container = document.getElementById("ordersList");
  container.innerHTML = "";
  
  orders.forEach((order, index) => {
    const div = document.createElement("div");
    div.classList.add("order-card");
    
    let timeLeft = order.minutes * 60;
    
    div.innerHTML = `
      <h3>Order for ${order.name}</h3>
      <p><strong>Item:</strong> ${order.item}</p>
      <p><strong>Location:</strong> ${order.district} - ${order.area}</p>
      <p><strong>Email:</strong> ${order.email}</p>
      <p><strong>Phone:</strong> ${order.phone}</p>
      <p id="timer-${index}"><strong>Estimated delivery:</strong> ${order.minutes} minutes</p>
    `;
    
    container.appendChild(div);
    
    const countdown = setInterval(() => {
      if (timeLeft <= 0) {
        clearInterval(countdown);
        document.getElementById(timer-${index}).innerHTML =
          "<strong>Delivered Successfully ✅</strong>";
      } else {
        timeLeft--;
        const mins = Math.floor(timeLeft / 60);
        const secs = timeLeft % 60;
        document.getElementById(timer-${index}).innerHTML =
          <strong>Arriving in:</strong> ${mins}m ${secs}s;
      }
    }, 1000);
  });
}

const districtsData = {
  "Hodan": ["Soona-key", "Tarabuunka", "KPP"],
  "Howlwadaag": ["Suuq Bacaad", "Jidka Warshadaha"],
  "Wadajir": ["Buulo Xuubey", "Danwadaag"],
  "Hamar Weyne": ["Shingaani", "Arbaca Rukun"],
  "Hamar Jajab": ["Suuqa Xoolaha", "Via Roma"],
  "Yaqshiid": ["Towfiiq", "Fagax"],
  "Karaan": ["Suuqa Xoolaha", "Jidka Balcad"],
  "Shibis": ["Zope", "Suuq Baad"],
  "Abdiaziz": ["Isbitaalka Digfeer", "Nasiib Buundo"]
};

const districtSelect = document.getElementById("district");
const subdistrictSelect = document.getElementById("subdistrict");
const submitBtn = document.getElementById("submitBtn");
const message = document.getElementById("message");
const deliveryList = document.getElementById("deliveryList");

let deliveries = [];

for (let district in districtsData) {
  let option = document.createElement("option");
  option.value = district;
  option.textContent = district;
  districtSelect.appendChild(option);
}

districtSelect.addEventListener("change", function() {
  subdistrictSelect.innerHTML = '<option value="">Select Sub-District</option>';
  let selected = districtsData[this.value] || [];
  selected.forEach(area => {
    let option = document.createElement("option");
    option.value = area;
    option.textContent = area;
    subdistrictSelect.appendChild(option);
  });
});

submitBtn.addEventListener("click", function() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const district = districtSelect.value;
  const subdistrict = subdistrictSelect.value;
  
  if (!name || !email || !phone || !district || !subdistrict) {
    message.style.color = "red";
    message.textContent = "All fields are required!";
    return;
  }
  
  if (!email.includes("@gmail.com")) {
    message.style.color = "red";
    message.textContent = "Email must be Gmail!";
    return;
  }
  
  if (phone.length < 9) {
    message.style.color = "red";
    message.textContent = "Invalid phone number!";
    return;
  }
  
  message.style.color = "green";
  message.textContent = "Delivery Registered Successfully!";
  
  const delivery = { name, email, phone, district, subdistrict };
  deliveries.push(delivery);
  
  renderDeliveries();
});