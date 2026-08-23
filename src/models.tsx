export class Person{
    constructor(
        public name: string, 
        public age: number
    ){}

    showInfor(): void{
        console.log(`Name: ${this.name}, Age: ${this.age}`)
    }
}

export class Student extends Person {
    constructor(name: string, age: number, public grade: string) {
        super(name, age)
    }

    showAllInfo(): void {
        console.log(`Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`)
    }
}

export class Car implements Vehicle, Movable {
    constructor(
        public brand: string,
        public model: string,
        public year: number
    ) {}

    showCarInfo(): void {
        console.log(`${this.brand} ${this.model} (${this.year})`)
    }

    start(): void {
        console.log(`${this.brand} ${this.model} is starting`)
    }

    move(): void {
        console.log(`${this.brand} ${this.model} is moving`)
    }
}

export class Rectangle {
    constructor(public width: number, public height: number) {}

    area(): number {
        return this.width * this.height
    }

    perimeter(): number {
        return 2 * (this.width + this.height)
    }
}

export class BankAccount {
    constructor(public balance: number = 0) {}

    deposit(amount: number): void {
        this.balance += amount
    }

    withdraw(amount: number): boolean {
        if (amount > this.balance) return false
        this.balance -= amount
        return true
    }
}

export class Book {
    constructor(
        public title: string,
        public author: string,
        public year: number
    ) {}
}

export class User {
    constructor(private _name: string) {}

    get name(): string {
        return this._name
    }

    set name(value: string) {
        this._name = value
    }
}

export class Product {
    constructor(public name: string, public price: number) {}
}

export interface Animal {
    name: string
    sound(): void
}

export class Account {
    public owner: string
    private balance: number
    readonly accountNumber: string

    constructor(owner: string, balance: number, accountNumber: string) {
        this.owner = owner
        this.balance = balance
        this.accountNumber = accountNumber
    }

    showBalance(): void {
        console.log(`${this.owner}'s balance: ${this.balance}`)
    }
}

export class AnimalBase {
    constructor(public name: string) {}

    protected makeSound(): void {
        console.log(`${this.name} makes a sound`)
    }

    showSound(): void {
        this.makeSound()
    }
}

export class Dog extends AnimalBase implements Animal {
    sound(): void {
        this.bark()
    }

    bark(): void {
        console.log(`${this.name}: Woof!`)
    }

    protected override makeSound(): void {
        this.bark()
    }
}

export class Cat extends AnimalBase implements Animal {
    sound(): void {
        this.meow()
    }

    meow(): void {
        console.log(`${this.name}: Meow!`)
    }

    protected override makeSound(): void {
        this.meow()
    }
}

export interface Flyable {
    fly(): void
}

export interface Swimmable {
    swim(): void
}

export class Bird implements Flyable {
    constructor(public name: string) {}

    fly(): void {
        console.log(`${this.name} is flying`)
    }
}

export class Fish implements Swimmable {
    constructor(public name: string) {}

    swim(): void {
        console.log(`${this.name} is swimming`)
    }
}

export abstract class Shape {
    abstract area(): number

    static describe(): void {
        console.log("A shape has an area")
    }
}

export class Square extends Shape {
    constructor(public side: number) {
        super()
    }

    area(): number {
        return this.side * this.side
    }
}

export class Circle extends Shape {
    constructor(public radius: number) {
        super()
    }

    area(): number {
        return Math.PI * this.radius ** 2
    }
}

export class Employee {
    constructor(public name: string) {}

    work(): void {
        console.log(`${this.name} is working`)
    }
}

export class Manager extends Employee {
    manage(): void {
        console.log(`${this.name} is managing the team`)
    }
}

export class Developer extends Employee {
    code(): void {
        console.log(`${this.name} is writing code`)
    }
}

export class Library {
    books: Book[] = []
    users: User[] = []

    addBook(book: Book): void {
        this.books.push(book)
    }

    addUser(user: User): void {
        this.users.push(user)
    }
}

export class Box<T> {
    constructor(public value: T) {}

    getValue(): T {
        return this.value
    }
}

export class Logger {
    private static instance: Logger

    private constructor() {}

    static getInstance(): Logger {
        if (!Logger.instance) Logger.instance = new Logger()
        return Logger.instance
    }

    log(message: string): void {
        console.log(`[LOG] ${message}`)
    }
}

export class MathUtil {
    static add(first: number, second: number): number {
        return first + second
    }

    static subtract(first: number, second: number): number {
        return first - second
    }

    static multiply(first: number, second: number): number {
        return first * second
    }

    static divide(first: number, second: number): number {
        if (second === 0) throw new Error("Cannot divide by zero")
        return first / second
    }
}

export interface Vehicle {
    start(): void
}

export class Bike implements Vehicle {
    start(): void {
        console.log("The bike is starting")
    }
}

export class Repository<T> {
    private items: T[] = []

    add(item: T): void {
        this.items.push(item)
    }

    getAll(): T[] {
        return [...this.items]
    }
}

export class Stack<T> {
    private items: T[] = []

    push(item: T): void {
        this.items.push(item)
    }

    pop(): T | undefined {
        return this.items.pop()
    }

    peek(): T | undefined {
        return this.items[this.items.length - 1]
    }

    isEmpty(): boolean {
        return this.items.length === 0
    }
}

export interface Payment {
    pay(amount: number): void
}

export class CashPayment implements Payment {
    pay(amount: number): void {
        console.log(`Paid ${amount} with cash`)
    }
}

export class CardPayment implements Payment {
    pay(amount: number): void {
        console.log(`Paid ${amount} with card`)
    }
}

export abstract class Appliance {
    abstract turnOn(): void
}

export class Fan extends Appliance {
    turnOn(): void {
        console.log("Fan is on")
    }
}

export class AirConditioner extends Appliance {
    turnOn(): void {
        console.log("Air conditioner is on")
    }
}

export class Order {
    constructor(public products: Product[] = []) {}

    totalPrice(): number {
        return this.products.reduce((total, product) => total + product.price, 0)
    }
}

export class Teacher extends Person {
    constructor(name: string, age: number, public subject: string) {
        super(name, age)
    }

    introduce(): void {
        console.log(`I am ${this.name}, I teach ${this.subject}`)
    }
}

export class Robot implements Movable {
    move(): void {
        console.log("Robot is moving")
    }
}

export interface Movable {
    move(): void
}

export class School {
    constructor(
        public students: Student[] = [],
        public teachers: Teacher[] = []
    ) {}

    displayInfo(): void {
        console.log(`Students: ${this.students.length}, Teachers: ${this.teachers.length}`)
        this.students.forEach(student => student.showAllInfo())
        this.teachers.forEach(teacher => teacher.introduce())
    }
}