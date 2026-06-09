const input = [
  { user: "A", amount: 100 },
  { user: "B", amount: 200 },
  { user: "A", amount: 50 }
];

const output={}
for (let i =0; i<input.length; i++){
    let u=input[i].user;
    let a=input[i].amount;
    if(!output[u]){
        output[u]=0;
    }
    output[u]=output[u]+a
}
console.log(output)