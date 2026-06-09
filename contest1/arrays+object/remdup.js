const input = [
  { id: 1, name: "A" },
  { id: 2, name: "B" },
  { id: 1, name: "A" }
]
const seen= []
for(let i=0; i<input.length; i++){
    if (input[i].id in seen){
        delete input[i];
    }
    else{
        seen.push(input[i].id);
    }
}
console.log(input);