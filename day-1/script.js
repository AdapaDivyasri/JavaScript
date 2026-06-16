// console.log("- - - welcome to javascript - - -");

// var a=10;
// var b="10";

// //equality
// if(a==b){
//     console.log("yess");
// }
// else{
//     console.log("nooo");
// }

// //strict equality
// if(a==b){
//     console.log("buchi");
// }
// else{
//     console.log("booo");
// }

// var data=[10,27.654,"riya",true]

// console.log(data);
// for(var index =0 ; index<data.length ;index++){
//     console.log(data[index]);

// }
// data.push("divya"); // adds element at the last...
// data.pop();
// data.shift(); //removes the frst element...
// data.unshift(78); //adds element at the frst...
// data.splice(2,"kiwi");
// console.log(data);


// // data.push()
// // data.pop()
// // data.shift()
// // data.unshift()
// // data.splice()

// // data.forEach()
// // data.map()
// // data.filter()
// // data.some()

// var data1=[10,20,30];
// var data2=[90,80,70];

// console.log(100, ...data1,50,...data2);

// //using var we can overide the varibles..
// var a=10;
// var a=20;
// console.log(a)

// //Es6 updates
// //we cant override the values but can use same variable
// let a=10;
// a=40;
// console.log(a)

// //we cant do both override or the modify the existing values..
// const a=10;
// console.log(a);

// //json
// let myData={
//     id:101,
//     name:"divya",
//     age:21,
//     techStack:["cloud","devops","fullstack"]
// }
// console.log(myData);
// console.log(myData.id);
// console.log(myData.techStack[0]);

// let userData=[
//     {
//         id:101,
//         name:"riya"
//     },
//     {
//         id:102,
//         name:"bavya"
//     }

// ]
// // console.log(userData)
// console.log(userData[0].name)

// // fn declaration
// function add(a,b){
//     // console.log(a+b)
//     // return a+b;
// }
// add(2,4)
// // console.log(add(2,4))

// //in fns the function calling is top so if we willnot call it after the function will give output only that fn is called before the function..
// function add(a,b){
//     console.log(a-b)
// }

// //function expression
// const addFun=function add(a,b){
//     console.log(a-b)
// }
// addFun(7,8)
// const addFun=function (a,b){
//     console.log(a-b)
// }
// addFun(2,5)

// //anonamaous fn..
// function (a,b){
//     console.log(a-b)
// }


// //arrow function..
// const addFun=(a,b)=>{
//     console.log(a+b);
// }
// addFun(7,5)
// //or
// const addFun=(a,b)=>{
//     return a+b
// }
// console.log(addFun(7,7))

// const addFun=(a,b)=>a+b;
// console.log(addFun(7,6))

// console.log(document)
// let h=document.getElementsByTagName("h1")
// // h.inn
// console.log(h)

// let para=document.getElementsByTagName("p")
// console.log(para)

// let p1=document.getElementById("para")
// console.log(p1)
// // console.log(p1.innerText="divya")
// console.log(p1.innerText="<b>divya<b>")
// // console.log(p1.innerHTML="<b>divya<b>")


// let p2=document.getElementsByClassName("p1")

// // console.log(p2)
// console.log(p2[0].innerText)
// console.log(p2[0].innerHTML="hima")


const colorCodes=[0,1,2,3,4,5,6,7,8,9,'a','b','c','d','e','f']

const changeColor=()=>{
    let display =document.getElementById("display")
    let code=document.getElementById("code")
    let randColor="#"
    for(let index=0;index<6;index++){
        var randNumber=Math.floor(Math.random() *16)
        randColor+=colorCodes[randNumber]
    }
    console.log(randNumber)
    console.log(randColor)
    display.style.backgroundColor=randColor
    code.innerText=randColor
}


// const change=()=>{
    
//     display.innerHTML="Audio"
//     display.style.color="white";
//     display.style.backgroundColor="black"

// }

