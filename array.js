// let a =[]
// console.log(a);
// let b = ["a","c","d"]
// console.log(b);

// let c = new Array(10,20,30)
// console.log(c);

// array methodsssssssssssssssssssssssssssssssssssssssssssss

//1

//  let array = ["html","css","javascript"]
//  let len = array.length;
//  console.log(len);
//  array.length = 4;
//  console.log(array);
//  array.length = 2;
//  console.log(array);

//2

// let array = [1,2,3,4]
// let str = array.toString();
// console.log(str);

//3

// let array = [1,2,3,4]
// let pos = array.at(0);
// console.log(pos);

//4

// let array = [1,2,3,4]
//  let str = array.join(" ");
//  console.log(str);

//5
//  let array = [1,2,3,4]
// array.push(0 ,"fgh");
// console.log(array);

//6
// let array = [1,2,3,4,6]
// let pos = array.pop();
 
// console.log(array.length);

//7

// let array = [1,2,3,4,6]
// let pos = array.unshift("fdsd");
 
// console.log(array);

//8

// let array = [1,2,3,4,6]
//  array.shift();
 
// console.log(array);

//9

// let array = "tyuio"
// let form = Array.from(array)
// console.log(form)

//10

// let array =  ["shabeeb", 10,true,{name:"fffff"} ]
//  Array.of(array)
// console.log(array)
//11

// let array = [1,2,3,4,6]
//  array.copyWithin(2,1);
 
// console.log(array);

//12

// let array = [1,2,3,4,6]
//  let d= array.entries();
//  for(let i of d){
// console.log(i);}

// let array =[['1', '2'], ['3', '4',['5', ['6'], '7']]];
//  let arr = array.flat(Infinity);
 
// console.log(arr);

// let arr=[2,3,4,5,6,7,8]
// let a = arr.findLastIndex(myy)
// function myy(val){
//     return val > 6
// }

// console.log(a);

// let arr = [1,3,4,2,1,3,1343,1234,23,34]
//   arr.sort(function(a , b){
//     return a-b;
//   });

//   console.log(arr)
// let arr = [-2,16,25,49]
// let sub = arr.map(mm)
// let m = arr.filter(nn)
// function mm(num){
//     return num<0
// }
// console.log(sub);
// function nn(num){
//     return  num > 16
// }
// console.log(m);
// const points = [40, 100, 1, 5, 25, 10];
// function myFunction() {
//   for (let i = points.length -1; i > 0; i--) {
//     let j = Math.floor(Math.random() * (i+1));
//     let k = points[i];
//     points[i] = points[j];
//     points[j] = k;
//   }
// }
// console.log(points)
// let ar =[2,3,4,2,4,2,422,2,43,3];
// ar.forEach(function(val){
//     console.log(val)
// });
// ar.forEach((val)=>{
//     val*val
    
// })
// console.log(ar);
//  let c = ar.map(function(element,index){
//     return {key : index +"th index" , value:element};
//  })
// console.log(c);
// let total = ar.reduce(sum)
// function sum(a , b){
// return a+b
// }
// console.log(total);

// let a = ["fgh","ghjk","hjkl"]
// // let total=a.reduce((aa,bb)=> aa + bb,0)
// // console.log(total);
// let c = a.reduce(su,[])
// function su(acu,val,inde){
//     acu.push({key:inde , value:val})
//   return acu;
// }
// console.log(c);

// const std ={
//     name:"shabeeb",
//     palce:"pattambi",
//     batch:53,
// };
// for(let key in std){
//     console.log(key)
// }
// for(let i in std){
//      console.log(i)
// }

// let arr = [[1,2,3,4,10,12][1,2,3,4]]
// let array = [["a","b","c","d"]["a","b","c","d"]]
//  let res = array.flatMap((a) => a.split(""))
//  console.log(res);
//  res = arr.filter((b)=> b%2===0)
//  console.log(res);
//  res = arr.find((num)=> num>10)
//  console.log(res);

//   console.log(arr.fill(3,0,6));
// console.log(arr.splice(0,0," "," "))
//  for(let i in arr){
//     console.log(i);


    
//  }

//            console.log( "*"
//              +"\n" +" "+ "* * * * *"
//              +"\n" +"  "+ "* * * *"
//              +"\n" +"  "+ " * * *"
//              +"\n" +"    "+ "* *"
//              +"\n" +"     "+ "*");
//  let arr = [1,2,8,4,5,6,0,7]
//     let x=arr.forEach((val) => {
//         return x.push(val)
    
    
//  });
//  console.log(x);
//   console.log(Math.max(...arr))
//  let nu = arr.filter((a)=> a>2)
//  console.log(nu);

// let arrr=["iam shabeeb vk i am still work on bridgeoin"]
// arrr = arrr.s
// let vowels= "aeiouAEIUO"
// let count = 0;
//  arrr.forEach((keys,i) =>{
//     if(vowels.includes(keys[i])){
//         count++
//     }
    
//  })
//  console.log(count)
//  for(let x of keys){
//    console.log(x);
//   }

// function a(n){
//     if(n ==0 || n===1){
//      return 1;
//   }
//      return n * a(n-1);
//   }
//  console.log(a(5));
  

// function a(n){
//     if(n<0){
//         return ;
//     }
//     return a(n)
// }
// console.log(a(30));
// function fibb(n){
//     if(n===0 ) return 1;
//     if(n===1) return 0;
//     return fibb(n-1) + fibb(n-2);
// }
// console.log(fibb(9));

// function down(n){
//     if(n===10) return 1;
//     console.log(n);
//      down(n-1);
    
// }
// down(30);

// function fact(n){
//     if(n===0||n===1) return 1;
//      n = n*fact(n-1);
//     console.log(n); 
// }
// fact(5)

// function sum(n){
//     if(n === 0){
//          console.log(n)
//         return 0;
       
//     }
//     n +sum(n-1)
     
// }
// sum(10)
// function sum(n){
//  if(n===0) return 0;
//  return n + sum(n-1)
// }
// console.log(sum(5));
  
// function dd(n){
//     if(n<1){
//     return 0;
//     }
//    return dd(n-1) + dd(n-2);
// }
// let a = dd(8);
// console.log(a);
// function oo(){
//     console.log("1");
//     setTimeout(function(){
//         console.log("3")
//     },2000)
// }
// oo()
// console.log("2");
// (printss = function(a,b){
//     console.log(a+b);
    
// }(10,20));
//  printss(30,29);
// (printname = function (a,b) {
//     console.log("The function is executed by " + a + b);
// })(10,20);

// printname(20,40);

// function myfac(num, ...numbers){
//     return numbers.map(n=>n*num)
// }
// console.log(myfac(4,1,2,3,4))

// function person(age,name){
//  console.log(this.age=age);
//   console.log(this.name=name);
// }
// person("shabeeb",20)

// const s={
//     name:"shabeeb",
//     age:20,
//     userid:function(){
//         console.log(this.name + this.age);
//     }
// };
//  s.userid();

// const a =[1,2,3,4,5,6,4];
// const[x,y,z,e,c]=a;
// console.log(x,y,z)

// let a=10 , b= 20;
// [a,b]=[b,a];
// console.log(a);
// console.log(b);

// function s(...v){
//     console.log(v)
//     return v
// }
// let [fird,...sen]= s(1,2,3,4,5,6,7);
// console.log(fird,sen);


// let obj ={
//     x:"shabeeb",
//     y:26,
//  z:53,
// };

// let {y,z,x}=obj;
// console.log(z);
//  x=1;
// let x;
// console.log(x);
//    x=1
//  console.log(x) 
//    const x;

// x();
// let x = function(){
//     console.log("vvv")
// }
// x();
// function aa(name){
//     this.name=name;
//      bb =  function(){
//       console.log(this.name)
//     };
    // setTimeout(function(){
    //   console.log(this.name)
    // },2000)
    
//     return bb();
    
// }
// aa("ggg")


// function double(x) {
//   return x * 2;
// }

// function increment(x) {
//   return x + 1;
// }

// function compose(f, g) {
//   return function(x) {
//     return f(g(x));
//   };
// }

// const result = compose(double, increment)(3);
// console.log(result);


// function shout(str) {
//   return str + "!";
// }

// function toUpper(str) {
//   return str.toUpperCase();
// }

// const loud =compose(shout, toUpper);
// console.log(loud("hello"));
// loud(a,b)

// Object.prototype.print =function(){
//   console.log("haii");
  
// }
// let a={
  
// };
// a.print();


// function ab(val){
//   this.val=val
// }

// ab.prototype.hai = function(){
//   console.log(this.val);
// }

// let s = new ab();
// s.name ="shabeeb";


// s.hai()

// function ab(name){
//   this.name
// }

// Object.prototype.ddd = function(){
//   console.log("happy")
// }
// let Obj ={
//   name:"shabeeb",
//   batch:53,
// };

// console.log(Obj.age);
// Obj.ddd()
// function mul(num1,num2){
//   this.num1=num1;
//   this.num2=num2;
// }
// mul.prototype.multiplication=function(){
//     let x = this.num1 + this.num2;
//    console.log("result is"+x)
// }

// function add(num1,num2){
//   this.num1=num1;
//   this.num2=num2;
// }
// add.prototype.additionnn= function(){
//    let x = this.num1 +this.num2;
//    console.log("result is"+x)
// }
// let addition1 = new add(10,20);
// let addition2 = new add(100,20);
// let addition3 = new add(99,20);
// let addition4 = new add(1,20);
// addition1.additionnn()
// addition2.additionnn()
// addition4.additionnn()
// addition3.additionnn()


// Object.prototype.age=12
// let std = {
//   name:"shabeeb"
// }
// console.log(std.age)
// let a = {
//   name:"shabeeb",
 
//   };


// let b = {
//   sayhi:function(){
//     console.log("haaaaaaaaaaaaaaiiiiiiiiiiiiiiiiiii");}
// }
// b.__proto__=a
// // Object.setPrototypeOf(a,b)
// b.sayhi();
// console.log(b.name)
// function aa(...name){
//   return (this.age*this.barch+name)
// }
// let a={
//   name:"fghj",
//   age:23,
//   barch:3,
// }
// let b = aa.bind(a,"zxcvbn","dfghj","fgh")
// console.log(b())


// const a={
//   name:"shabeeb",
//   batch:53,
//   userid:function(mmm){
//     return this.name+this.batch+mmm;
//   }
// }
// const b={
//   name:"mubaris",
//   batch:53
// }

// let id = a.userid.bind(a,"fgh")
// console.log(id());


// function ab(city,and){
//   console.log(this.name , city,and)
// }
// const aaa={
//   name:"shabeeb"
// }

// ab.apply({name:"shabeeb"},["fghjk",455])
// let mymap= new Map();
// mymap.set("name","shaa");
// mymap.set("name","shabbb");
// console.log(mymap)

// let s1 = new Set("shabeeb")

// s1.add("s")
// s1.add("h")
// s1.add("b")
// s1.add("s")
// console.log(s1)
// let myset = new Set()
// myset.add(23);
// myset.add("shabeeb")
// myset.add(["ssss","dddd"])

// const it= myset.values();
// console.log(it);

// let myy = new Set([1,2,3,4,5,6,7,"fgh","fghj"])
// let ite = myy.forEach(i=>{
// //   console.log(i);
// // });

// function ab(){
//   let va =function(){
//     console.log("fghj");
//   }
//    function dd(){
//     va();

//   }
// return dd;
// }
// dd();

// let a = 5.6;
// console.log(Math.abs(a))
// console.log(Math.floor(a))
// console.log(Math.cbrt(a))
// console.log(Math.pow(3,4))

// console.log(Math.random()*10)

// function ab(){

// }
const arr = [1,2,3,4]
const [x,y,...z] = arr 

 console.log(z);
 