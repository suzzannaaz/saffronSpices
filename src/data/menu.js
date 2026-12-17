const img = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=75`;
export const categories = ['Biriyani','Burgers','Pizza','Starters','Main Course','Desserts','Beverages'];
// name, category, price, veg, rating, photo, description, tag
const rows = [
['Chicken Dum Biryani','Biriyani',260,0,4.8,'1563379091339-03b21ab4a4f8','Saffron basmati sealed and slow-cooked with tender chicken.','best'],
['Kerala Beef Biryani','Biriyani',290,0,4.9,'1589302168068-964664d93dc0','Pepper beef roast layered with fragrant kaima rice.','best'],
['Malabar Chicken Biryani','Biriyani',280,0,4.7,'1633945274405-b6c8069047b0','Thalassery style, with fried onion, cashew and raisins.','popular'],
['Vegetable Dum Biryani','Biriyani',210,1,4.4,'1642821373181-696a54913e93','Garden vegetables, mint and whole spices under a dum lid.'],
['Classic Cheeseburger','Burgers',220,0,4.6,'1568901346375-23c9450c58cd','Grilled patty, cheddar, pickles and house sauce.','popular'],
['Crispy Paneer Burger','Burgers',190,1,4.3,'1550547660-d9450f859349','Crunchy paneer, slaw and mint mayo in a toasted bun.'],
['Margherita Pizza','Pizza',299,1,4.5,'1574071318508-1cdbab80d002','Tomato, fresh mozzarella and basil on a blistered crust.','popular'],
['Spiced Chicken Pizza','Pizza',379,0,4.6,'1565299624946-b28f40a0ae38','Tandoori chicken, onion, peppers and mozzarella.','chef'],
['Paneer Tikka','Starters',240,1,4.6,'1567188040759-fb8a883dc6d8','Charred cottage cheese in a smoky yoghurt marinade.','chef'],
['Fiery Chicken Wings','Starters',250,0,4.5,'1527477396000-e27163b481c2','Sticky chilli glaze with a hint of curry leaf.'],
['Punjabi Samosa','Starters',90,1,4.4,'1601050690597-df0568f70950','Two flaky parcels of spiced potato with chutney.'],
['Paneer Butter Masala','Main Course',260,1,4.7,'1631452180519-c014fe946bc7','Soft paneer in a velvety tomato and cashew gravy.','best'],
['Butter Chicken','Main Course',320,0,4.8,'1603894584373-5ac82b2ae398','Tandoor chicken simmered in a buttery tomato sauce.','popular'],
['Chicken Grill','Main Course',340,0,4.7,'1598103442097-8b74394b95c6','Half chicken, charcoal grilled, with garlic dip.','chef'],
['Dal Tadka','Main Course',180,1,4.3,'1546833999-b9f581a1996d','Yellow lentils finished with ghee, cumin and garlic.'],
['Chocolate Brownie','Desserts',160,1,4.8,'1606313564200-e75d5e30476c','Warm, fudgy and dense with dark chocolate.','best'],
['Baked Cheesecake','Desserts',210,1,4.6,'1533134242443-d4fd215305ad','Creamy slice on a buttery biscuit base.'],
['Vanilla Sundae','Desserts',140,1,4.2,'1563805042-7684c019e1cb','Vanilla ice cream with chocolate sauce.'],
['Fresh Lime Soda','Beverages',80,1,4.5,'1513558161293-cdaf765ed2fd','Sweet, salted or both, served sparkling.','popular'],
['Berry Milkshake','Beverages',150,1,4.4,'1572490122747-3968b75cc699','Thick shake blended to order.'],
['Iced Coffee','Beverages',130,1,4.3,'1461023058943-07fcbe16d735','Slow-brewed coffee over ice with milk.'],
];
export const foods = rows.map(([name,category,price,veg,rating,photo,desc,tag],i)=>({id:i+1,name,category,price,veg:!!veg,rating,image:img(photo),desc,tag}));
export const heroImage = img('1517248135467-4c7edcad34c4');
export const coupons = {
  SPICE20:{title:'20% off, up to ₹150',min:299,off:s=>Math.min(150,Math.round(s*.2))},
  WELCOME50:{title:'₹50 off your first order',min:199,off:()=>50},
  FREEDEL:{title:'Free delivery',min:499,off:()=>0,freeDelivery:true},
};
export const addOns = [{name:'Raita',price:30},{name:'Extra cheese',price:50},{name:'Boiled egg',price:20}];
export const addOnsFor = (f) => ['Desserts','Beverages'].includes(f.category) ? [] : addOns.filter(a => !(f.veg && a.name==='Boiled egg'));
