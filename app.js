document.getElementById("authName").style.display="none";

let cart = [];
let orderId = 1;

const items = [
  {id:1,name:"Masala Dosa",price:120,category:"south indian",img:"https://www.shutterstock.com/image-photo/side-view-isometric-angle-crispy-600nw-2600398075.jpg"},
  {id:2,name:"Gujarati Thali",price:250,category:"gujrati",img:"https://media.istockphoto.com/id/1156130293/photo/group-of-gujarati-snacks-like-jalebi-fafda-thepla-khaman-dhokla-aloo-bhujiya-khandvi-khakra.jpg?s=612x612&w=0&k=20&c=aUBFopzsLwLQtPRv-QgLa26-EfCJi5qxO6O3kxHPolY="},
  {id:3,name:"Kothimbir Vadi",price:150,category:"marathi",img:"https://i0.wp.com/www.lifeisforfood.com/wp-content/uploads/2023/02/Kothimbir-Vadi-1.jpg"},
  {id:4,name:"Dal Baati",price:220,category:"rajisthani",img:"https://thumbs.dreamstime.com/b/indian-cuisine-dal-baati-popular-rajasthan-uttar-pradesh-madhya-pradesh-indian-cuisine-dal-baati-105463478.jpg"},
  {id:5,name:"Paneer Tikka",price:200,category:"up",img:"https://media.istockphoto.com/id/1186759792/photo/paneer-tikka-at-skewers-in-white-plate-isolated-at-white-background-paneer-tikka-is-an-indian.jpg?s=612x612&w=0&k=20&c=gnTZywFrNTPV_YyGbqpV6w7XefKOGbglemK28qB8R58="},
  {id:6,name:"Idli Sambhar",price:100,category:"south indian",img:"https://thumbs.dreamstime.com/b/south-indian-cuisine-vegetarian-breakfast-rava-idli-idly-plate-isolated-white-background-south-indian-cuisine-355407681.jpg"},
];

function displayItems(data){
  const container = document.getElementById("itemsContainer");
  if(!container) return;
  container.innerHTML="";
  data.forEach(item=>{
    container.innerHTML+=`
      <div class="card">
        <img src="${item.img}">
        <div class="card-body">
          <h4>${item.name}</h4>
          <div class="price">₹${item.price}</div>
          <div class="veg">100% Veg</div>
          <button onclick="addToCart(${item.id})">Add to Cart</button>
        </div>
      </div>
    `;
  });
}

function filterCategory(){
  const value = document.getElementById("category").value;
  if(value===""){
    displayItems(items);
  }else{
    displayItems(items.filter(i=>i.category===value));
  }
}

function searchItem(){
  const value = document.getElementById("search").value.toLowerCase();
  displayItems(items.filter(i=>i.name.toLowerCase().includes(value)));
}


function addToCart(id){
  const item = items.find(i=>i.id===id);

  const existing = cart.find(c=>c.id===id);

  if(existing){
    existing.qty += 1;
  } else {
    cart.push({...item, qty:1});
  }

  openCart();
  renderCart();
}

function increaseQty(id){              // add item quantity
  const item = cart.find(i=>i.id===id);
  item.qty += 1;
  renderCart();
}

function decreaseQty(id){             // decrease item quantity
  const item = cart.find(i=>i.id===id);
  if(item.qty > 1){
    item.qty -= 1;
  } else {
    removeItem(id);
  }
  renderCart();
}

function removeItem(id){                    // remove item
  cart = cart.filter(i=>i.id!==id);
  renderCart();
}

function openCart(){
  document.getElementById("cart").classList.add("active");
}

function closeCart(){
  document.getElementById("cart").classList.remove("active");
}

function renderCart(){
  const cartBox = document.getElementById("cartItems");
  cartBox.innerHTML="";
  let total=0;

  cart.forEach((item)=>{
    total += item.price * item.qty;

    cartBox.innerHTML += `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong><br>
          ₹${item.price} x ${item.qty}
        </div>
        <div>
          <button onclick="decreaseQty(${item.id})">-</button>
          <button onclick="increaseQty(${item.id})">+</button>
          <button onclick="removeItem(${item.id})">❌</button>
        </div>
      </div>
    `;
  });

  let gst = total * 0.18;
  let delivery = total > 0 ? 40 : 0;
  let finalTotal = total + gst + delivery;

  document.getElementById("total").innerText = finalTotal.toFixed(2);
}

function placeOrder(){
  if(cart.length === 0){
    alert("Your cart is empty!");
    return;
  }

  alert("🎉 Order Placed Successfully!");

    cart = [];
    renderCart();
    closeCart();
}

displayItems(items);

let isLogin = true;

function openLogin(){
  isLogin = true;
  document.getElementById("authTitle").innerText = "Login";
  document.getElementById("authName").style.display = "none";
  document.getElementById("authModal").style.display = "flex";
}

function openSignup(){
  isLogin = false;
  document.getElementById("authTitle").innerText = "Signup";
  document.getElementById("authName").style.display = "block";
  document.getElementById("authModal").style.display = "flex";
}

function toggleAuth(){
  isLogin = !isLogin;
  document.getElementById("authTitle").innerText =
    isLogin ? "Login" : "Signup";
document.getElementById("authName").style.display =
  isLogin ? "none" : "block";
}

function submitAuth(){

  const name = document.getElementById("authName").value.trim();
  const email = document.getElementById("authEmail").value.trim();
  const pass = document.getElementById("authPass").value.trim();

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  
  if(!email || !pass){      // EMPTY FIELD CHECK
    alert("Please fill all required fields!");
    return;
  }

  
  if(!emailPattern.test(email)){     // EMAIL VALIDATION
    alert("Please enter valid email!");
    return;
  }
 
  if(pass.length < 6){             // SET MINIMUM PASSWORD LENGTH
    alert("Password must be at least 6 characters!");
    return;
  }

  if(isLogin){

    const user = JSON.parse(localStorage.getItem("user"));

    if(!user){
      alert("User not found. Please signup first.");
      return;
    }

    if(user.email === email && user.pass === pass){
      localStorage.setItem("loggedIn","true");
      alert("Login successful!");
      closeAuth();
      checkLogin();
    } else{
      alert("Incorrect email or password!");
    }

  } else {

    if(!name){            // THIS IS FOR SIGNUP VALIDATION
      alert("Name is required for signup!");
      return;
    }

    localStorage.setItem("user",
      JSON.stringify({name,email,pass})
    );

    alert("Signup successful! Please login.");
    toggleAuth();
  }
}

function closeAuth(){
  document.getElementById("authModal").style.display="none";
}

function logout(){
  localStorage.removeItem("loggedIn");
  checkLogin();
}
function checkLogin(){

  const status = localStorage.getItem("loggedIn");
  const user = JSON.parse(localStorage.getItem("user"));

  const loginBtn = document.getElementById("loginBtn");
  const signupBtn = document.getElementById("signupBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const welcomeUser = document.getElementById("welcomeUser");

  if(status === "true" && user){
    loginBtn.style.display = "none";
    signupBtn.style.display = "none";
    logoutBtn.style.display = "inline-block";
    welcomeUser.innerText = "Hi, " + user.name;

  } else {
    loginBtn.style.display = "inline-block";
    signupBtn.style.display = "inline-block";
    logoutBtn.style.display = "none";
    welcomeUser.innerText = "";
  }
}

checkLogin();

function saveOrder(){
  let history = JSON.parse(localStorage.getItem("orders")) || [];
  history.push({
    id: "ORD" + String(history.length+1).padStart(3,'0'),
    items: cart,
    date: new Date().toLocaleString()
  });
  localStorage.setItem("orders", JSON.stringify(history));
  alert("Order placed successfully!");
  cart=[];
  renderCart();
}
