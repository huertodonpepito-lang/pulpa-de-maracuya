(() => {
"use strict";
const categories = {
 jugos: {title:"Jugos y cremoladas", recipes:[
  {name:"Jugo de maracuyá", time:"5 min", yield:1, unit:"L", desc:"Refrescante y equilibrado. Una proporción sencilla para preparar en casa o vender por volumen.",
   ingredients:[[200,"g","Pulpa Don Pepito"],[700,"ml","Agua fría para empezar"],[65,"g","Azúcar (ajustable)"],[null,"","Agua adicional y hielo al gusto"]],
   steps:["Descongela la pulpa en refrigeración y mézclala con el agua inicial.","Licúa brevemente o mezcla con una cuchara. Si prefieres un jugo sin pepas, pásalo por un colador.","Añade el azúcar poco a poco y prueba. Completa con agua fría hasta el volumen final indicado.","Sirve frío, con hielo si deseas."],
   tip:"Proporción de referencia: 200 g de pulpa por litro de bebida final. Con 1 kg de pulpa puedes preparar aproximadamente 5 litros."},
  {name:"Cremolada de maracuyá", time:"10 min + 4–6 h de congelación", yield:1, unit:"L",desc:"Una textura helada y granulada, con intenso sabor tropical.",
   ingredients:[[250,"g","Pulpa Don Pepito"],[600,"ml","Agua para empezar"],[130,"g","Azúcar (ajustable)"],[null,"","Agua adicional para completar el volumen"]],
   steps:["Mezcla la pulpa con el agua y disuelve el azúcar. Completa con agua hasta el volumen final indicado.","Vierte la mezcla en un recipiente poco profundo apto para congelación.","Congela y remueve con un tenedor cada 30–45 minutos, hasta formar cristales finos. El tiempo varía con el congelador.","Remueve o tritura brevemente antes de servir."],
   tip:"Con 1 kg de pulpa obtienes aproximadamente 4 L de mezcla. El azúcar también ayuda a conseguir una textura menos dura; ajusta tras una prueba."}
 ]},
 bebidas:{title:"Cócteles y bebidas",recipes:[
  {name:"Refresco tropical sin alcohol",time:"5 min",yield:1,unit:"vaso",desc:"Burbujeante, cítrico y refrescante, ideal para toda la familia.",
   ingredients:[[50,"g","Pulpa Don Pepito"],[150,"ml","Agua con gas fría"],[15,"ml","Jugo de limón"],[15,"ml","Jarabe de azúcar (ajustable)"],[null,"","Hielo y menta al gusto"]],
   steps:["Coloca la pulpa, el limón y el jarabe en un vaso.","Agrega hielo y completa con agua con gas.","Mezcla suavemente y decora con menta."],
   tip:"Para una limonada sin gas, sustituye el agua con gas por agua fría."},
  {name:"Maracuyá sour con pisco",time:"5 min",yield:1,unit:"cóctel",desc:"Una versión frutal y equilibrada, sin clara de huevo.",
   ingredients:[[60,"ml","Pisco"],[40,"g","Pulpa Don Pepito"],[15,"ml","Jugo de limón"],[20,"ml","Jarabe de azúcar"],[null,"","Hielo al gusto"]],
   steps:["Añade pisco, pulpa, limón y jarabe a una coctelera con hielo.","Agita durante unos 15 segundos.","Cuela y sirve en una copa fría. Prueba y ajusta el equilibrio entre dulce y ácido."],
   tip:"Bebida con alcohol, solo para adultos. Disfruta con moderación."}
 ]},
 postres:{title:"Postres y helados",recipes:[
  {name:"Cheesecake frío de maracuyá",time:"30 min + 4 h de refrigeración",yield:8,unit:"porciones",desc:"Base crocante, relleno cremoso y una cobertura brillante de maracuyá.",
   ingredients:[[180,"g","Galletas de vainilla"],[80,"g","Mantequilla derretida"],[400,"g","Queso crema"],[200,"ml","Crema de leche"],[200,"g","Leche condensada"],[150,"g","Pulpa Don Pepito para el relleno"],[10,"g","Gelatina sin sabor"],[50,"ml","Agua para hidratar la gelatina"],[120,"g","Pulpa Don Pepito para la cobertura"],[35,"g","Azúcar para la cobertura"]],
   steps:["Tritura las galletas, mezcla con mantequilla y presiona en el fondo de un molde desmontable. Refrigera.","Hidrata la gelatina en el agua fría y disuélvela siguiendo las instrucciones de su empaque.","Bate queso crema, crema, leche condensada y la pulpa del relleno. Incorpora la gelatina disuelta y vierte sobre la base.","Refrigera al menos 4 horas, hasta cuajar.","Cocina la pulpa de cobertura con el azúcar unos minutos hasta espesar un poco, deja enfriar, cubre el cheesecake y refrigera."],
   tip:"La receta base corresponde a un molde de unos 20 cm. Para más porciones, usa varios moldes y conserva refrigerado."},
  {name:"Helado cremoso de maracuyá",time:"15 min + 6 h de congelación",yield:1,unit:"L",desc:"Helado casero sin máquina, cremoso y con un toque ácido.",
   ingredients:[[250,"g","Pulpa Don Pepito"],[400,"ml","Crema de leche fría para batir"],[300,"g","Leche condensada"]],
   steps:["Descongela la pulpa en refrigeración. Si deseas una textura lisa, cuélala.","Bate la crema fría hasta formar picos suaves.","Mezcla por separado la leche condensada con la pulpa e incorpora la crema con movimientos envolventes.","Vierte en un recipiente con tapa y congela al menos 6 horas, hasta que esté firme."],
   tip:"Rendimiento aproximado: varía según el aire incorporado al batir la crema."}
 ]},
 platos:{title:"Platos y salsas",recipes:[
  {name:"Alitas en salsa de maracuyá",time:"50–60 min",yield:4,unit:"porciones",desc:"Alitas doradas con una salsa tropical, brillante, agridulce y con carácter.",
   ingredients:[[1000,"g","Alitas de pollo"],[150,"g","Pulpa Don Pepito"],[60,"g","Miel"],[30,"ml","Sillao (salsa de soya)"],[15,"ml","Vinagre de manzana"],[15,"ml","Aceite vegetal"],[2,"dientes","Ajo picado"],[null,"","Sal y pimienta al gusto"]],
   steps:["Precalienta el horno a 200 °C. Seca las alitas con papel de cocina, sazona y mezcla con el aceite.","Distribúyelas en una bandeja y hornea alrededor de 35–45 minutos, dándoles vuelta a mitad de cocción. Comprueba con un termómetro que alcancen al menos 74 °C en su interior, sin tocar el hueso.","Mientras tanto, cocina la pulpa con miel, sillao, vinagre y ajo a fuego medio durante 5–8 minutos, hasta que la salsa espese ligeramente.","Mezcla las alitas ya cocidas con la salsa y sirve. Acompaña con ensalada, papas o vegetales."],
   tip:"La salsa también queda bien con pollo a la parrilla. Mantén separados los utensilios y superficies que tocaron el pollo crudo.",source:"https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"},
  {name:"Vinagreta tropical de maracuyá",time:"5 min",yield:4,unit:"porciones",desc:"Una salsa fresca para ensaladas, vegetales y platos a la parrilla.",
   ingredients:[[80,"g","Pulpa Don Pepito"],[45,"ml","Aceite de oliva"],[15,"ml","Vinagre de manzana"],[15,"g","Miel"],[5,"g","Mostaza"],[null,"","Sal y pimienta al gusto"]],
   steps:["Mezcla la pulpa, el vinagre, la miel y la mostaza.","Incorpora el aceite en hilo mientras bates con un tenedor.","Sazona al gusto y sirve sobre tu ensalada o plato. Conserva en refrigeración hasta usar."],
   tip:"Puedes colar parte de las pepas si prefieres una vinagreta más ligera."}
 ]}
};
const dialog=document.getElementById("recetario");
const categoryTitle=document.getElementById("recipe-category");
const tabs=document.getElementById("recipe-tabs");
const title=document.getElementById("recipe-title");
const desc=document.getElementById("recipe-description");
const time=document.getElementById("recipe-time");
const yieldEl=document.getElementById("recipe-yield");
const ingredientList=document.getElementById("recipe-ingredients");
const steps=document.getElementById("recipe-steps");
const tip=document.getElementById("recipe-tip");
const source=document.getElementById("recipe-source");
const scale=document.getElementById("recipe-scale");
const close=document.getElementById("recipe-close");
let activeCategory="jugos",activeRecipe=0,previousFocus=null;
const num=n=>new Intl.NumberFormat("es-PE",{maximumFractionDigits:2}).format(n);
function quantity(n,unit){
 if(n===null)return "";
 if(unit==="g"&&n>=1000)return num(n/1000)+" kg";
 if(unit==="ml"&&n>=1000)return num(n/1000)+" L";
 return num(n)+" "+unit;
}
function outputYield(n,unit){
 if(unit==="L")return num(n)+" L aprox.";
 if(unit==="vaso")return num(n)+(n===1?" vaso":" vasos");
 if(unit==="cóctel")return num(n)+(n===1?" cóctel":" cócteles");
 return num(n)+" porciones";
}
function drawAmounts(){
 const recipe=categories[activeCategory].recipes[activeRecipe];
 const m=Number(scale.value)||1;
 yieldEl.textContent=outputYield(recipe.yield*m,recipe.unit);
 ingredientList.replaceChildren(...recipe.ingredients.map(([amount,unit,name])=>{
   const li=document.createElement("li");
   const label=document.createElement("span");label.textContent=name;
   const qty=document.createElement("strong");qty.textContent=amount===null?"Al gusto":quantity(amount*m,unit);
   li.append(label,qty);return li;
 }));
}
function chooseRecipe(i){
 activeRecipe=i;scale.value="1";
 const recipe=categories[activeCategory].recipes[i];
 [...tabs.children].forEach((b,j)=>{b.setAttribute("aria-pressed",String(j===i));});
 title.textContent=recipe.name;desc.textContent=recipe.desc;time.textContent=recipe.time;
 steps.replaceChildren(...recipe.steps.map(s=>{const li=document.createElement("li");li.textContent=s;return li;}));
 tip.textContent=recipe.tip;
 source.hidden=!recipe.source;
 if(recipe.source)source.href=recipe.source;
 drawAmounts();
}
function openCategory(key,trigger){
 if(!categories[key])return;
 previousFocus=trigger;
 activeCategory=key;categoryTitle.textContent=categories[key].title;
 tabs.replaceChildren(...categories[key].recipes.map((r,i)=>{
  const b=document.createElement("button");b.type="button";b.className="recipe-tab";b.textContent=r.name;b.addEventListener("click",()=>chooseRecipe(i));return b;
 }));
 chooseRecipe(0);
 if(typeof dialog.showModal==="function"){dialog.showModal();}
 else{dialog.setAttribute("open","");dialog.classList.add("recipe-fallback");}
 document.body.classList.add("recipe-open");
 dialog.scrollTop=0;close.focus();
}
function dismiss(){
 if(typeof dialog.close==="function")dialog.close();
 else{dialog.removeAttribute("open");dialog.classList.remove("recipe-fallback");document.body.classList.remove("recipe-open");previousFocus?.focus();}
}
document.querySelectorAll("[data-recipe-category]").forEach(b=>b.addEventListener("click",()=>openCategory(b.dataset.recipeCategory,b)));
close.addEventListener("click",dismiss);
scale.addEventListener("change",drawAmounts);
dialog.addEventListener("close",()=>{document.body.classList.remove("recipe-open");previousFocus?.focus();});
dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss();}});
})();
