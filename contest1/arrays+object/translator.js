const input = {
  en: { hello: "Hello", bye: "Goodbye" },
  fr: { hello: "Bonjour", bye: "Au revoir" },
  es: { hello: "Hola" }
}

const output = {};
for (let lang in input)
{
    for (let word in input[lang])
    {
        let trans = input[lang][word]
        if(!output[word]){
            output[word]={};
        }
        output[word][lang]=trans;
    }
}
console.log(output);