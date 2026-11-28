/* Shared data layer: demo data + localStorage so the shop page and vendor dashboard stay in sync */
const DB={
  get(k,d){try{const v=localStorage.getItem('lm_'+k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem('lm_'+k,JSON.stringify(v))}catch(e){}}
};
const CATS=['Grocery','Fruits & Veg','Dairy','Bakery','Stationery'];
const seedVendors=[
 {id:1,name:'Sharma General Store',area:'Model Town',km:0.8,cat:'Grocery',reviews:[{u:'Anita',r:5,t:'Fresh stock and honest prices.'},{u:'Ravi',r:4,t:'Pickup was quick.'}]},
 {id:2,name:'Green Basket Fruits',area:'Civil Lines',km:1.5,cat:'Fruits & Veg',reviews:[{u:'Meena',r:5,t:'Very fresh vegetables.'}]},
 {id:3,name:'Gill Dairy and Bakery',area:'Model Town',km:2.1,cat:'Dairy',reviews:[{u:'Sam',r:4,t:'Great paneer.'}]},
 {id:4,name:'Kapoor Stationers',area:'Old Market',km:3.0,cat:'Stationery',reviews:[]}
];
const seedProducts=[
 [1,'Basmati Rice 1kg','Grocery',95,40,'🍚'],[1,'Sugar 1kg','Grocery',46,60,'🧂'],[1,'Toor Dal 1kg','Grocery',140,25,'🫘'],
 [1,'Milk 1L','Dairy',60,12,'🥛'],[2,'Tomato 1kg','Fruits & Veg',30,50,'🍅'],[2,'Apple 1kg','Fruits & Veg',150,20,'🍎'],
 [2,'Potato 1kg','Fruits & Veg',24,80,'🥔'],[3,'Milk 1L','Dairy',58,30,'🥛'],[3,'Paneer 200g','Dairy',85,15,'🧀'],
 [3,'Bread Loaf','Bakery',40,20,'🍞'],[4,'Notebook A4','Stationery',45,100,'📓'],[4,'Ball Pen (10 pack)','Stationery',60,70,'🖊️']
].map((p,i)=>({id:i+1,vid:p[0],name:p[1],cat:p[2],price:p[3],stock:p[4],icon:p[5]}));

let vendors=DB.get('vendors',seedVendors),products=DB.get('products',seedProducts),orders=DB.get('orders',[]);
const save=()=>{DB.set('vendors',vendors);DB.set('products',products);DB.set('orders',orders)};
const avg=v=>v.reviews.length?(v.reviews.reduce((a,r)=>a+r.r,0)/v.reviews.length).toFixed(1):'New';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2800)}
/* Another tab (shop or dashboard) changed the data: reload and redraw */
window.addEventListener('storage',()=>{vendors=DB.get('vendors',vendors);products=DB.get('products',products);orders=DB.get('orders',orders);window.renderShop&&renderShop()});
