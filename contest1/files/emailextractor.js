const fs = require('fs')

fs.readFile("users.json", "utf-8", (err,data)=>{
    
    let jdata = JSON.parse(data);
    
    
    for(let i=0; i< jdata.length; i++)
    {   
       let currmail = jdata[i].email;
       fs.appendFile('email.txt',currmail+"\n", (err)=>{
           if(err){
               console.log(err);
           }
       });
       console.log(currmail);
    }
    
    }
)