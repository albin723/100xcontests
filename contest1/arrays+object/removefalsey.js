const input = { a: 0, b: null, c: "hello", d: undefined, e: 5 };

for (let key in input)
{
    if(!input[key]){
        delete input[key];
    }
    
}
console.log(input);
