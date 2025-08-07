// const arr = [1,2,3,4,5,6,7]
// let sum = arr.reduce((total,val)=> total+val,0)
// console.log(sum);

var b=19;
function hey(){
    let a = 10;
    
  return function hh(){
       console.log(b);
       a++;
    }
}
let bb = hey()
bb()
bb()


// const objec = {
//     name:"shabeeb vk",
//     batch:53,
//     id:()=>{
//         console.log(this.name + this.batch);
//     }
// };
// objec.id()

// const arr = [1,2,3,1,6,2,3,4,5];

// for (let i = 1; i <= 5; i++) {
//   setTimeout(function() {
//     console.log(i);
//   },i* 1000);
// }
// i=1;
// while(i<=5){
//     setTimeout(function(){
//         console.log(i);
//     },i*1000);
//      i++;
// }
// let i = 1;

// let s = setInterval(function () {
//   console.log(i);
//   i++;
//   if(i>10){
//   clearInterval(s);
//   }
// }, 1000);
