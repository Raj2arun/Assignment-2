class BankAccountDetails {
    Owner:string;
    balance:number;
    accounttype:string;
    deposit:number;
    

   constructor(Owner:string,balance:number,accounttype:string)
    {
        this.Owner=Owner;
      this.accounttype=accounttype;
        this.balance=balance;
    }
deposite(amount:number)
{
    this.balance+=amount;
 
   console.log (`deposited=${amount} new balance:${this.balance} `)
 
}
 
Showbalance()
{
    console.log(`balance: ${this.balance}`)
}
 
Accounttype()
{
    console.log(`Account type: ${this.accounttype}`)
}
}
 
const acc=new BankAccountDetails("arun",1200,"savings")
acc.deposite(1000);
 acc.Showbalance();
 acc.Accounttype();


 class SavingsAccount extends BankAccountDetails {

    Showbalance()
{
    console.log(`balance: ${this.balance}`)
}

 }

 const save = new SavingsAccount("arun",1200,"savings");
 save.Showbalance();
