// const addData=(a:number,b:number):number =>{
//     return a+b;
// }
// console.log(addData(40,15));

// const practiceMul =((x:number,y:number):number =>x%y)(5,2);
// console.log(practiceMul);

// function add1(a1:number,b1:number):number{
//     return a1*b1;

// }
// console.log(add1(5,10));

const emailId = {
   name:'test',
    date:Date.now(),
    domain:'test.com',
    email : function(): string {
        return`${this.name}${this.date}${this.domain}`
    }
}

console.log(emailId.email());


