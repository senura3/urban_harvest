import"./main-C53lGIk8.js";const p=[{id:"p001",name:"Reusable Produce Bags (Set of 5)",category:"Kitchen",impact:"Very low",price:1990,image:"/images/products/reusable-bags.jpg",desc:"Washable mesh bags that replace single-use plastic produce bags."},{id:"p002",name:"Beeswax Food Wraps (Set of 3)",category:"Kitchen",impact:"Low",price:2450,image:"/images/products/beewax-wrap.jpg",desc:"Reusable alternative to cling wrap. Wash and reuse for months."},{id:"p003",name:"Bamboo Toothbrush (Pack of 2)",category:"Personal Care",impact:"Low",price:750,image:"images/products/bamboo-toothbrush.jpg",desc:"Biodegradable bamboo handle with soft bristles."},{id:"p004",name:"Natural Deodorant Stick",category:"Personal Care",impact:"Low",price:1650,image:"/images/products/natural-deodorant.jpg",desc:"Aluminum-free deodorant in recyclable packaging."},{id:"p005",name:"Compost Starter Kit",category:"Home",impact:"Low",price:3990,image:"/images/products/compost-kit.jpg",desc:"Begin composting at home with an easy starter guide."},{id:"p006",name:"Refill Laundry Detergent (2L)",category:"Home",impact:"Very low",price:2850,image:"/images/products/refill-detergent.jpg",desc:"Concentrated refill detergent that reduces plastic waste."},{id:"p007",name:"Monthly Refill Delivery",category:"Services",impact:"Very low",price:2500,image:"/images/products/refill-delivary.jpg",desc:"Get essential refills delivered in reusable containers."},{id:"p008",name:"Eco Home Starter Consultation (Online)",category:"Services",impact:"Carbon neutral",price:1800,image:"/images/products/consultation.jpg",desc:"30-minute session to reduce waste in your home."}],n=document.getElementById("product-grid"),c=document.getElementById("categoryFilter"),d=document.getElementById("sortFilter"),l=document.getElementById("searchInput"),m=document.querySelectorAll("[data-chip]");function g(){const r=c?.value||"All",e=(l?.value||"").trim().toLowerCase();let a=[...p];r!=="All"&&(a=a.filter(t=>t.category===r)),e&&(a=a.filter(t=>(t.name+" "+t.desc).toLowerCase().includes(e)));const s=d?.value||"recommended";return s==="price-asc"&&a.sort((t,i)=>t.price-i.price),s==="price-desc"&&a.sort((t,i)=>i.price-t.price),s==="name"&&a.sort((t,i)=>t.name.localeCompare(i.name)),a}function o(){if(!n)return;const r=g();n.innerHTML=r.map(e=>`
  <article class="card">

    <img
      src="${e.image}"
      alt="${e.name}"
      loading="lazy"
      width="900"
      height="600"
      style="
        width:100%;
        height:180px;
        object-fit:cover;
        border-radius:16px;
        border:1px solid var(--color-border);
      "
    />

    <div style="margin-top:12px;">
      <h3 style="margin:0;">${e.name}</h3>
      <p style="opacity:.75; margin:6px 0 0;">
        ${e.category} • Impact: ${e.impact}
      </p>
      <p style="opacity:.9; margin:10px 0 0;">${e.desc}</p>

      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:14px;">
        <strong>LKR ${e.price}</strong>
        <button class="btn-primary" type="button">Add</button>
      </div>
    </div>

  </article>
`).join(""),n.querySelectorAll("[data-add]").forEach(e=>{e.addEventListener("click",()=>{e.textContent="Added ✓",setTimeout(()=>e.textContent="Add",900)})})}m.forEach(r=>{r.addEventListener("click",()=>{const e=r.getAttribute("data-chip");c&&(c.value=e),o()})});c?.addEventListener("change",o);d?.addEventListener("change",o);l?.addEventListener("input",o);o();
