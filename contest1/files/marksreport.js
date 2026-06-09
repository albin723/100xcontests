const fs = require('fs')

fs.readFile("marks.json", "utf-8", (err,data)=>{
    
    let jdata = JSON.parse(data);
    
    let h=0;
    let l=9999999999;
    let sum=0
    for(let i=0; i< jdata.length; i++)
    {   
       if (jdata[i].marks > h){
        h=jdata[i].marks;
       }
       if(jdata[i].marks <l){
        l=jdata[i].marks;
       }
       sum+=jdata[i].marks;
    }
    let avgm = (sum/jdata.length)
    fs.writeFile('report.txt',"highest "+h+"\nlowest "+l+"\naverage "+avgm, (err)=>{
        if(err)
        {
            console.log(err);
        }
    })
    
    }
)