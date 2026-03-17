// Encapsulation  ---> wrapping data (variables) and methods inside a class 

class BankAccount {
    #balance= 1000;
    deposit(amount) {
        if (amount > 0){
            this.#balance += amount;
        }
        else {
            console.log("please enter valid amount");
        }
    }
    getBalance() {
    return this.#balance;
}
}
const account = new BankAccount();
account.deposit(1000);
account.balance;
console.log(account.getBalance());




