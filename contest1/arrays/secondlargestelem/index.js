const arr = [10, 25, 8, 99, 67];
let lar=0
let slar=0
for(let i=0; i<arr.length; i++){
    if (arr[i]>lar)  {
        slar=lar;
        lar=arr[i]
    }
    else if(arr[i]>slar){
        slar=arr[i]
    }
}
console.log(slar)