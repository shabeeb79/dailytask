const products = [{name:"A",price:200},{name:"B",price:100},{name:"C",price:150},{name:"D",price:200}];
let srt = products.sort((a,b) =>a.price-b.price)
console.log(srt);
let add = srt.reduce((total,val) => total+val.price,0)
console.log(add);


//for loop

const items =[2,5,7,8,9,0,3];
let i;
for(i=0;i<items.length;i++){
    if(items[i]>items[i+1]){
        console.log(items[i])
    }       
    }
