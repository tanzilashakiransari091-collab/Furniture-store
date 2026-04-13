var cart = 0;
var currentCategory = "sofas";

var allProducts = {
  sofas:{
    s1:{name:"Velvet Luxury Sofa",price:85000,src:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs4C6FakVRwvwaOyECWw3XOkdpJCWPwfJpvg&s",description:"Premium velvet sofa"},
    s2:{name:"Nordic Oak Sofa",price:62000,src:"https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800",description:"Modern wooden sofa"},
    s3:{name:"Chesterfield Sofa",price:90000,src:"https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=800",description:"Classic leather sofa"},
    s4:{name:"Grey Comfort Sofa",price:50000,src:"https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800",description:"Soft comfortable sofa"}
  },

  beds:{
    b1:{name:"King Luxury Bed",price:120000,src:"https://images.unsplash.com/photo-1505693314120-0d443867891c?w=800",description:"Royal king bed"},
    b2:{name:"Modern Bed",price:70000,src:"https://images.unsplash.com/photo-1505691723518-36a5ac3b2a7c?w=800",description:"Minimal modern bed"},
    b3:{name:"Canopy Bed",price:140000,src:"https://images.unsplash.com/photo-1505692952047-1a7831e0c8b6?w=800",description:"Luxury canopy bed"},
    b4:{name:"Wooden Bed",price:80000,src:"https://images.unsplash.com/photo-1505691723518-36a5ac3b2a7c?w=800",description:"Classic wooden bed"}
  },

  tables:{
    t1:{name:"Marble Dining Table",price:55000,src:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800",description:"Premium marble table"},
    t2:{name:"Office Desk",price:25000,src:"https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800",description:"Work desk"},
    t3:{name:"Coffee Table",price:15000,src:"https://images.unsplash.com/photo-1499933374294-4584851497cc?w=800",description:"Modern coffee table"},
    t4:{name:"Round Table",price:22000,src:"https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800",description:"Dining table"},
    t5:{name:"Side Table",price:12000,src:"https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800",description:"Stylish side table"}
  }
};

/* ================= DOM ================= */

var allCards, sidebar, cartCount;

/* ================= FIX INIT (MAIN BUG FIX) ================= */

window.onload = function(){
  allCards = document.getElementById("allCards");
  sidebar = document.getElementById("sidebar");
  cartCount = document.getElementById("cartCount");

  initSidebar();

  setTimeout(function(){
    loadProducts(currentCategory);
  }, 50);
};

/* ================= SIDEBAR ================= */

function initSidebar(){
  sidebar.innerHTML = "<h3>Categories</h3>";

  for(var c in allProducts){
    sidebar.innerHTML += `<h5 onclick="loadProducts('${c}')">${c.toUpperCase()}</h5>`;
  }
}

/* ================= LOAD PRODUCTS ================= */

function loadProducts(cat){

  if(!allProducts[cat]) return;

  currentCategory = cat;

  document.getElementById("catTitle").innerText = cat.toUpperCase();

  allCards.innerHTML = "";

  for(var k in allProducts[cat]){
    var p = allProducts[cat][k];

    allCards.innerHTML += `
      <div class="card">
        <img src="${p.src}"
          loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800'">

        <div class="card-info">
          <h3>${p.name}</h3>
          <p>${p.description}</p>
          <b>Rs ${p.price.toLocaleString()}</b>

          <button class="primary-btn" onclick="addToCart()">
            Add to Cart
          </button>
        </div>
      </div>
    `;
  }
}

/* ================= CART ================= */

function addToCart(){
  cart++;
  cartCount.innerText = cart;
  showToast("Added to Cart");
}

/* ================= SEARCH FIX ================= */

function searchProduct(){

  var val = document.getElementById("searchBox").value.toLowerCase();

  if(val.trim() === ""){
    loadProducts(currentCategory);
    return;
  }

  allCards.innerHTML = "";

  for(var c in allProducts){
    for(var k in allProducts[c]){
      var p = allProducts[c][k];

      if(p.name.toLowerCase().includes(val)){
        allCards.innerHTML += `
          <div class="card">
            <img src="${p.src}">
            <div class="card-info">
              <h3>${p.name}</h3>
              <b>Rs ${p.price.toLocaleString()}</b>
            </div>
          </div>
        `;
      }
    }
  }
}

/* ================= PAGE SWITCH FIX ================= */

function showSection(id){

  ["home","about","login","signup"].forEach(p=>{
    var el = document.getElementById(p+"-section");
    if(el) el.style.display = "none";
  });

  var target = document.getElementById(id+"-section");
  if(target) target.style.display = "block";

  if(id === "home"){
    setTimeout(function(){
      loadProducts(currentCategory);
    }, 50);
  }
}

/* ================= HOME RESET ================= */

function goHome(){
  document.getElementById("searchBox").value = "";
  currentCategory = "sofas";
  showSection("home");

  setTimeout(function(){
    loadProducts("sofas");
  }, 50);
}

/* ================= TOAST ================= */

function showToast(msg){
  var t = document.createElement("div");
  t.innerText = msg;

  t.style = `
    position:fixed;
    bottom:20px;
    right:20px;
    background:#4b2e2e;
    color:white;
    padding:12px 18px;
    border-radius:8px;
    z-index:9999;
  `;

  document.body.appendChild(t);
  setTimeout(()=>t.remove(),2000);
}