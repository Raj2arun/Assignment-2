// let name1:string="Arun";
// const siteURL:string="http://localhost:3000";
// console.log(siteURL);

// let age=8;
// let name2="alpha";
// let june:any="juike";
// june=1;
// console.log(june);

// let good:unknown=12;
// good="hello";
// console.log(good);
// let numbers = [10, 20, 30, 40, 50];
// let sum = 0;
// ;

// for (let i = 0; i < numbers.length; i++) {
//     sum = sum+numbers[i];
// }

// let average = sum / numbers.length;
// console.log("Average = " + average);

// const breads:string[]=["milkbread","chocobee","cake"];
// for(let bread of breads){

// }

// const teachers =[
// {teachername : "steve",role:"assistant",id:214},
// {teachername : "alex", role:"professor",id:444}
// ]
// console.log(teachers[0].teachername);
// console.log(teachers[1].id);
// console.log(teachers[1].role,teachers[0].id);



// const numbr:number[]=[1,5,66,99,512,2154];
// let even:number[]=[];
// let odd:number[]=[];
// let prime:number[]=[];
// for(const num of numbr){
//     if(num%2===0){
//         console.log(`${num}this is even`);
//         even.push(num);
//     }
//     else{
//         odd.push(num);
//         console.log(`${num} this is odd`);
//     }
//     let isprime =true;
//     if(num <=1){
//         isprime = false;
//     }
//     else{
//         for(let i=2;i<num;i++){
//             if(num%i===0){
//                 isprime=false;
//                 break;
//             }
//         }
//     }
// if(isprime){
//     prime.push(num);
// }

// }
// console.log(odd,even,prime);

function calculator (a: number,b: number,operator: string): number | string{
switch(operator){
    case "add":
        return a+b;
    case "sub":
        return a-b;
    case "multiply":
        return a*b;
 default:"return invalid input";
}

}
console