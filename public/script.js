const API_PRODUCTS="/api/products"
const API_LOGIN="/api/login"
const API_SIGNUP="/api/signup"

let allProducts=[]
let currentCategory="All"

function saveUser(user){
localStorage.setItem("freshmartUser",JSON.stringify(user))
}

function getUser(){
return JSON.parse(localStorage.getItem("freshmartUser")||"null")
}

function logout(){
localStorage.removeItem("freshmartUser")
window.location.href="login.html"
}

function getCart(){
return JSON.parse(localStorage.getItem("freshmartCart")||"[]")
}

function saveCart(cart){
localStorage.setItem("freshmartCart",JSON.stringify(cart))
}

function addToCart(product){
let cart=getCart()
const existing=cart.find(item=>item.id===product.id)
if(existing){
existing.qty+=1
}else{
cart.push({...product,qty:1})
}
saveCart(cart)
updateCartCount()
alert(product.name+" added to cart")
}

function increaseQty(id){
let cart=getCart()
cart=cart.map(item=>item.id===id?{...item,qty:item.qty+1}:item)
saveCart(cart)
renderCartPage()
updateCartCount()
}

function decreaseQty(id){
let cart=getCart()
cart=cart.map(item=>item.id===id?{...item,qty:item.qty-1}:item).filter(item=>item.qty>0)
saveCart(cart)
renderCartPage()
updateCartCount()
}

function removeItem(id){
let cart=getCart().filter(item=>item.id!==id)
saveCart(cart)
renderCartPage()
updateCartCount()
}

function cartTotals(){
const cart=getCart()
let total=0
let count=0
cart.forEach(item=>{
total+=item.price*item.qty
count+=item.qty
})
return {total,count}
}

function updateCartCount(){
const el=document.getElementById("cartCount")
if(el){
el.textContent=cartTotals().count
}
}

async function loadProducts(){
const res=await fetch(API_PRODUCTS)
allProducts=await res.json()
renderProducts()
}

function filteredProducts(){
const searchInput=document.getElementById("searchInput")
const searchValue=searchInput?searchInput.value.trim().toLowerCase():""
return allProducts.filter(p=>{
const matchCategory=currentCategory==="All"||p.category===currentCategory
const matchSearch=p.name.toLowerCase().includes(searchValue)||p.category.toLowerCase().includes(searchValue)
return matchCategory&&matchSearch
})
}

function renderProducts(){
const grid=document.getElementById("productsGrid")
if(!grid)return
const products=filteredProducts()
document.getElementById("itemCount").textContent=products.length
grid.innerHTML=""
products.forEach(product=>{
const card=document.createElement("div")
card.className="product-card"
card.innerHTML=`
<div class="product-emoji">${product.icon}</div>
<div class="product-title">${product.name}</div>
<div class="product-meta">${product.category} • ${product.unit}</div>
<div class="price">₹${product.price}</div>
<div class="card-actions">
<button class="qty-btn" onclick='quickView(${JSON.stringify(product).replace(/'/g,"&#39;")})'>View</button>
<button class="add-btn" onclick='addToCart(${JSON.stringify(product).replace(/'/g,"&#39;")})'>Add</button>
</div>
`
grid.appendChild(card)
})
updateCartCount()
}

function quickView(product){
alert(product.name+" | "+product.category+" | "+product.unit+" | ₹"+product.price)
}

function renderCartPage(){
const container=document.getElementById("cartContainer")
if(!container)return
const cart=getCart()
if(cart.length===0){
container.innerHTML=`<div class="empty-state">Your cart is empty</div>`
return
}
let itemsHTML=`<div class="cart-list">`
cart.forEach(item=>{
itemsHTML+=`
<div class="cart-item">
<div class="cart-icon">${item.icon}</div>
<div>
<div class="cart-name">${item.name}</div>
<div class="cart-meta">${item.category} • ${item.unit}</div>
</div>
<div>₹${item.price}</div>
<div class="qty-controls">
<button onclick="decreaseQty(${item.id})">-</button>
<span>${item.qty}</span>
<button onclick="increaseQty(${item.id})">+</button>
</div>
<div>
<button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
</div>
</div>
`
})
itemsHTML+=`</div>`
const totals=cartTotals()
itemsHTML+=`
<div class="cart-summary">
<div class="total-box">Items: ${totals.count}</div>
<div class="total-box">Subtotal: ₹${totals.total}</div>
<div class="total-box">Delivery: ₹${totals.total>0?40:0}</div>
</div>
<div class="checkout-actions">
<a href="index.html"><button class="big-btn gray">Continue Shopping</button></a>
<a href="checkout.html"><button class="big-btn green">Proceed to Checkout</button></a>
</div>
`
container.innerHTML=itemsHTML
}

function renderCheckout(){
const wrapper=document.getElementById("checkoutItems")
const totalEl=document.getElementById("checkoutTotal")
if(!wrapper||!totalEl)return
const cart=getCart()
if(cart.length===0){
wrapper.innerHTML=`<div class="empty-state">No items in cart</div>`
totalEl.textContent="₹0"
return
}
let html=""
let total=0
cart.forEach(item=>{
const line=item.price*item.qty
total+=line
html+=`
<div class="order-line">
<span>${item.icon} ${item.name} x ${item.qty}</span>
<span>₹${line}</span>
</div>
`
})
total+=40
wrapper.innerHTML=html
totalEl.textContent="₹"+total
}

function setupCategories(){
const buttons=document.querySelectorAll(".category-btn")
buttons.forEach(btn=>{
btn.addEventListener("click",()=>{
buttons.forEach(b=>b.classList.remove("active"))
btn.classList.add("active")
currentCategory=btn.dataset.category
renderProducts()
})
})
}

function setupSearch(){
const input=document.getElementById("searchInput")
if(input){
input.addEventListener("input",renderProducts)
}
}

function protectHomePages(){
const path=window.location.pathname
const protectedPages=["/index.html","/cart.html","/checkout.html","/"]
if(protectedPages.includes(path)){
const user=getUser()
if(!user&&path!=="/login.html"&&path!=="/signup.html"){
window.location.href="login.html"
}
}
}

document.addEventListener("DOMContentLoaded",()=>{
protectHomePages()

const loginForm=document.getElementById("loginForm")
if(loginForm){
loginForm.addEventListener("submit",async e=>{
e.preventDefault()
const username=document.getElementById("loginUsername").value
const password=document.getElementById("loginPassword").value
const res=await fetch(API_LOGIN,{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({username,password})
})
const data=await res.json()
if(data.success){
saveUser({username:data.username})
window.location.href="index.html"
}else{
alert(data.message||"Login failed")
}
})
}

const signupForm=document.getElementById("signupForm")
if(signupForm){
signupForm.addEventListener("submit",async e=>{
e.preventDefault()
const username=document.getElementById("signupUsername").value
const password=document.getElementById("signupPassword").value
const res=await fetch(API_SIGNUP,{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({username,password})
})
const data=await res.json()
alert(data.message)
window.location.href="login.html"
})
}

const logoutBtn=document.getElementById("logoutBtn")
if(logoutBtn){
logoutBtn.addEventListener("click",logout)
}

if(document.getElementById("productsGrid")){
loadProducts()
setupCategories()
setupSearch()
}

if(document.getElementById("cartContainer")){
renderCartPage()
}

if(document.getElementById("checkoutItems")){
renderCheckout()
}

const checkoutForm=document.getElementById("checkoutForm")
if(checkoutForm){
checkoutForm.addEventListener("submit",e=>{
e.preventDefault()
if(getCart().length===0){
alert("Your cart is empty")
return
}
alert("Order placed successfully!")
localStorage.removeItem("freshmartCart")
window.location.href="index.html"
})
}
})