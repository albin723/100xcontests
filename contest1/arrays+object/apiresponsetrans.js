const input = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];
const output = {}
for(let i =0; i<input.length ;i++){
    let idd= parseInt(input[i].id) ;
    let namee=input[i].name;
    output[idd]=namee;
}

console.log(output)