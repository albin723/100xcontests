const input = [
  { id: 1, category: "electronics", price: 100 },
  { id: 2, category: "clothes", price: 50 },
  { id: 3, category: "electronics", price: 200 }
];
const revenue = {}

for(let i=0; i<input.length; i++){
    let cat =  input[i].category;
    let p = input[i].price;
    if(!revenue[cat])
    {
        revenue[cat]=0;
    }
    revenue[cat]+=p

}
console.log(revenue);