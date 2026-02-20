// // class User {
// //     private name: string;
// //     private age: number;

// //     constructor(userName: string, userAge: number) {
// //         this.name = userName;
// //         this.age = userAge;
// //     }

// //     greet() {
// //         console.log(`Привет, я ${this.name}, мне ${this.age} лет`);
// //     }
// // }

// // const alex = new User('Alex', 25);
// // const vika = new User('Vika', 19);

// // alex.greet();
// // vika.greet();

// class BankAccount {
//     private balance: number;
//     private owner: string;

//     constructor(owner: string, balance: number) {
//         this.balance = balance;
//         this.owner = owner;
//     }

//     public deposit (amount: number) {
//         if (amount <= 0) {
//             console.log("Ошибка: Сумма должна быть больше нуля!");
//             return;
//         }
//         this.balance += amount;

//         console.log(`${this.owner}, вас счет пополнен на ${amount}
//         Текущий баланс: ${this.balance}`
//        );
//     }

//     public withdraw(amount: number) {
//         if (amount > this.balance) {
//             console.log("Ошибка: Недостаточно средств!");
//             return;
//         }
//        this.balance -= amount;
//        console.log(`Выдано: ${amount}. Остаток ${this.balance}`);

//     }

// }

// const myAccount = new BankAccount("Alex", 0);

// myAccount.deposit(500);
// myAccount.withdraw(200);
// myAccount.deposit(1000);

class AudioPlayer {
    private _volume: number = 0;

    get volume(): number {
        return this._volume;
    }

    set volume(v: number) {
        if (v < 0) {
            this._volume = 0;
        } else if (v > 100) {
            this._volume = 100;
        } else {
            this._volume = v;
        }
    }
}

const myPlayer = new AudioPlayer();
myPlayer.volume = 150;
console.log(myPlayer.volume);

class Cart {
    private items: string[] = [];

    public addItem(item: string): void {
        this.items.push(item);
    }

    public getItems(): string[] {
        return [...this.items];
    }

    public clear(): void {
        this.items = [];
    }
}

const myCart = new Cart();
myCart.addItem("Телефон");
myCart.addItem("Чехол");

console.log(myCart.getItems());

myCart.clear();
console.log(myCart.getItems());