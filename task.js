// // a- sort
// const order = [200,450,130,50,1000,20];
// let values =order.sort((a,b)=>{
//     return a-b
// })
// console.log(values);
// //b- forEach


// values.forEach((num)=>{
//     console.log(num);
    
// });


// //c- filter


// let filterr = values.filter(a =>{
//     return a>100;
// })
// console.log(filterr);

// //d-map
// let mapp = values.map(num =>{
//     return num-10})
//     console.log(mapp);
    
// // e-reduce

// let redd = mapp.reduce((acc,num)=>{
//     return acc+num
// })
// console.log(redd);

let arr1 = [2,3,4,7,9,2,7,3,8]

  let unique = arr1.filter((a)=> arr1.indexOf(a)!==arr1.lastIndexOf(a))
 console.log(unique)
// for(i=0; i<arr1.length;i++){
//     for(j=i+1;j<arr1.length;j++){
//         if(i!==j)
//         console.log(i);
        
//     }
// }

// function a(b){
//      b();
// }

// function b(a){
//     let c= 10+20
//      console.log(c)
// }
// a(b)
// b(a)