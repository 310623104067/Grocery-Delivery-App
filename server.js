const express=require("express")
const path=require("path")

const app=express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,"public")))

const user={username:"Karthik",password:"Karthik_2005"}

const products=[
{id:1,name:"Apple",price:120,category:"Fruits",icon:"🍎",unit:"1 kg"},
{id:2,name:"Banana",price:60,category:"Fruits",icon:"🍌",unit:"1 dozen"},
{id:3,name:"Orange",price:90,category:"Fruits",icon:"🍊",unit:"1 kg"},
{id:4,name:"Mango",price:150,category:"Fruits",icon:"🥭",unit:"1 kg"},
{id:5,name:"Grapes",price:85,category:"Fruits",icon:"🍇",unit:"500 g"},
{id:6,name:"Pineapple",price:95,category:"Fruits",icon:"🍍",unit:"1 pc"},
{id:7,name:"Watermelon",price:110,category:"Fruits",icon:"🍉",unit:"1 pc"},
{id:8,name:"Strawberry",price:180,category:"Fruits",icon:"🍓",unit:"250 g"},
{id:9,name:"Guava",price:70,category:"Fruits",icon:"🍈",unit:"1 kg"},
{id:10,name:"Papaya",price:65,category:"Fruits",icon:"🥭",unit:"1 pc"},

{id:11,name:"Tomato",price:40,category:"Vegetables",icon:"🍅",unit:"1 kg"},
{id:12,name:"Potato",price:30,category:"Vegetables",icon:"🥔",unit:"1 kg"},
{id:13,name:"Onion",price:35,category:"Vegetables",icon:"🧅",unit:"1 kg"},
{id:14,name:"Carrot",price:50,category:"Vegetables",icon:"🥕",unit:"500 g"},
{id:15,name:"Brinjal",price:45,category:"Vegetables",icon:"🍆",unit:"500 g"},
{id:16,name:"Cucumber",price:30,category:"Vegetables",icon:"🥒",unit:"500 g"},
{id:17,name:"Capsicum",price:60,category:"Vegetables",icon:"🫑",unit:"500 g"},
{id:18,name:"Corn",price:40,category:"Vegetables",icon:"🌽",unit:"2 pcs"},
{id:19,name:"Broccoli",price:95,category:"Vegetables",icon:"🥦",unit:"250 g"},
{id:20,name:"Garlic",price:55,category:"Vegetables",icon:"🧄",unit:"250 g"},

{id:21,name:"Milk",price:32,category:"Dairy",icon:"🥛",unit:"500 ml"},
{id:22,name:"Curd",price:40,category:"Dairy",icon:"🥣",unit:"400 g"},
{id:23,name:"Butter",price:58,category:"Dairy",icon:"🧈",unit:"200 g"},
{id:24,name:"Cheese",price:120,category:"Dairy",icon:"🧀",unit:"200 g"},
{id:25,name:"Paneer",price:90,category:"Dairy",icon:"🧀",unit:"200 g"},
{id:26,name:"Yogurt",price:45,category:"Dairy",icon:"🥛",unit:"400 g"},

{id:27,name:"Chocolate",price:80,category:"Sweets",icon:"🍫",unit:"1 pack"},
{id:28,name:"Laddu",price:140,category:"Sweets",icon:"🍬",unit:"500 g"},
{id:29,name:"Jalebi",price:130,category:"Sweets",icon:"🍯",unit:"500 g"},
{id:30,name:"Cake",price:220,category:"Sweets",icon:"🍰",unit:"1 pc"},
{id:31,name:"Cookies",price:75,category:"Sweets",icon:"🍪",unit:"1 box"},
{id:32,name:"Ice Cream",price:110,category:"Sweets",icon:"🍨",unit:"500 ml"},

{id:33,name:"Bread",price:40,category:"Packed",icon:"🍞",unit:"1 loaf"},
{id:34,name:"Biscuits",price:25,category:"Packed",icon:"🍪",unit:"1 pack"},
{id:35,name:"Pasta",price:70,category:"Packed",icon:"🍝",unit:"500 g"},
{id:36,name:"Noodles",price:45,category:"Packed",icon:"🍜",unit:"1 pack"},
{id:37,name:"Rice",price:75,category:"Packed",icon:"🍚",unit:"1 kg"},
{id:38,name:"Atta",price:58,category:"Packed",icon:"🌾",unit:"1 kg"},
{id:39,name:"Sugar",price:48,category:"Packed",icon:"🧂",unit:"1 kg"},
{id:40,name:"Salt",price:20,category:"Packed",icon:"🧂",unit:"1 kg"},
{id:41,name:"Tea Powder",price:95,category:"Packed",icon:"🫖",unit:"250 g"},
{id:42,name:"Coffee",price:160,category:"Packed",icon:"☕",unit:"200 g"},

{id:43,name:"Juice",price:45,category:"Beverages",icon:"🧃",unit:"1 ltr"},
{id:44,name:"Soft Drink",price:40,category:"Beverages",icon:"🥤",unit:"750 ml"},
{id:45,name:"Mineral Water",price:20,category:"Beverages",icon:"💧",unit:"1 ltr"},
{id:46,name:"Coconut Water",price:45,category:"Beverages",icon:"🥥",unit:"1 pc"},
{id:47,name:"Green Tea",price:140,category:"Beverages",icon:"🍵",unit:"25 bags"},
{id:48,name:"Energy Drink",price:95,category:"Beverages",icon:"🥤",unit:"250 ml"},

{id:49,name:"Chips",price:20,category:"Snacks",icon:"🥔",unit:"1 pack"},
{id:50,name:"Nachos",price:60,category:"Snacks",icon:"🫓",unit:"1 pack"},
{id:51,name:"Popcorn",price:50,category:"Snacks",icon:"🍿",unit:"1 pack"},
{id:52,name:"Peanuts",price:55,category:"Snacks",icon:"🥜",unit:"250 g"},
{id:53,name:"Murukku",price:65,category:"Snacks",icon:"🥨",unit:"250 g"},
{id:54,name:"Mixture",price:70,category:"Snacks",icon:"🍘",unit:"250 g"}
]

app.post("/api/login",(req,res)=>{
const {username,password}=req.body
if(username===user.username&&password===user.password){
return res.json({success:true,username:user.username})
}
res.status(401).json({success:false,message:"Invalid username or password"})
})

app.post("/api/signup",(req,res)=>{
const {username,password}=req.body
if(!username||!password){
return res.status(400).json({success:false,message:"Fill all fields"})
}
res.json({success:true,message:"Signup successful. Use login to continue."})
})

app.get("/api/products",(req,res)=>{
res.json(products)
})

app.get("/",(req,res)=>{
res.sendFile(path.join(__dirname,"public","login.html"))
})

app.listen(3000,()=>{
console.log("Server running at http://localhost:3000")
})