
import {
	Account,
	AirConditioner,
	Animal,
	AnimalBase,
	BankAccount,
	Bird,
	Bike,
	Book,
	Box,
	Car,
	CardPayment,
	CashPayment,
	Cat,
	Circle,
	Developer,
	Dog,
	Employee,
	Fan,
	Fish,
	Flyable,
	Library,
	Logger,
	Manager,
	MathUtil,
	Movable,
	Order,
	Payment,
	Person,
	Product,
	Rectangle,
	Repository,
	Robot,
	School,
	Shape,
	Square,
	Stack,
	Student,
	Swimmable,
	Teacher,
	User,
	Vehicle
} from "./models"

// Cau 1
console.log("---------------1--------------")
new Person("Chung", 21).showInfor()

// Cau 2
console.log("---------------2--------------")
new Student("An", 20, "A").showAllInfo()

// Cau 3
console.log("---------------3--------------")
new Car("Toyota", "Camry", 2024).showCarInfo()

// Cau 4
console.log("---------------4--------------")
const rectangle = new Rectangle(10, 5)
console.log(`Area: ${rectangle.area()}, Perimeter: ${rectangle.perimeter()}`)

// Cau 5
console.log("---------------5--------------")
const bankAccount = new BankAccount(100)
bankAccount.deposit(50)
bankAccount.withdraw(30)
console.log(`Balance: ${bankAccount.balance}`)

// Cau 6
console.log("---------------6--------------")
console.log(new Book("Clean Code", "Robert C. Martin", 2008))

// Cau 7
console.log("---------------7--------------")
const user = new User("Chung")
user.name = "Nguyen Chung"
console.log(`User name: ${user.name}`)

// Cau 8
console.log("---------------8--------------")
const products = [new Product("Pen", 20), new Product("Keyboard", 150)]
console.log(products.filter(product => product.price > 100))

// Cau 9
console.log("---------------9--------------")
const animals: Animal[] = [new Dog("Buddy"), new Cat("Mimi")]
animals.forEach(animal => animal.sound())

// Cau 10
console.log("---------------10--------------")
new Account("Chung", 1000, "ACC001").showBalance()

// Cau 11
console.log("---------------11--------------")
new Dog("Rex").bark()
new Cat("Kitty").meow()

// Cau 12
console.log("---------------12--------------")
const flyingBird: Flyable = new Bird("Eagle")
const swimmingFish: Swimmable = new Fish("Nemo")
flyingBird.fly()
swimmingFish.swim()

// Cau 13
console.log("---------------13--------------")
console.log(`Square area: ${new Square(4).area()}`)
console.log(`Circle area: ${new Circle(3).area()}`)

// Cau 14
console.log("---------------14--------------")
const manager = new Manager("Lan")
const developer = new Developer("Minh")
manager.work()
manager.manage()
developer.work()
developer.code()

// Cau 15
console.log("---------------15--------------")
const library = new Library()
library.addBook(new Book("TypeScript Handbook", "Microsoft", 2024))
library.addUser(new User("Chung"))
console.log(`Books: ${library.books.length}, Users: ${library.users.length}`)

// Cau 16
console.log("---------------16--------------")
console.log(new Box<number>(123).getValue())
console.log(new Box<string>("Hello").getValue())

// Cau 17
console.log("---------------17--------------")
Logger.getInstance().log("Application started")

// Cau 18
console.log("---------------18--------------")
console.log(MathUtil.add(10, 5), MathUtil.subtract(10, 5))
console.log(MathUtil.multiply(10, 5), MathUtil.divide(10, 5))

// Cau 19
console.log("---------------19--------------")
animals.forEach(animal => animal.sound())

// Cau 20
console.log("---------------20--------------")
const vehicles: Vehicle[] = [new Car("Honda", "Civic", 2023), new Bike()]
vehicles.forEach(vehicle => vehicle.start())

// Cau 21
console.log("---------------21--------------")
const repository = new Repository<Product>()
repository.add(new Product("Mouse", 80))
console.log(repository.getAll())

// Cau 22
console.log("---------------22--------------")
const stack = new Stack<number>()
stack.push(1)
stack.push(2)
console.log(`Peek: ${stack.peek()}, Pop: ${stack.pop()}, Empty: ${stack.isEmpty()}`)

// Cau 23
console.log("---------------23--------------")
const payments: Payment[] = [new CashPayment(), new CardPayment()]
payments.forEach(payment => payment.pay(100))

// Cau 24
console.log("---------------24--------------")
new Fan().turnOn()
new AirConditioner().turnOn()

// Cau 25
console.log("---------------25--------------")
Shape.describe()

// Cau 26
console.log("---------------26--------------")
console.log(`Order total: ${new Order(products).totalPrice()}`)

// Cau 27
console.log("---------------27--------------")
new Teacher("Mai", 35, "TypeScript").introduce()

// Cau 28
console.log("---------------28--------------")
const baseAnimals: AnimalBase[] = [new Dog("Max"), new Cat("Luna")]
baseAnimals.forEach(animal => animal.showSound())

// Cau 29
console.log("---------------29--------------")
const movableObjects: Movable[] = [new Car("Ford", "Focus", 2022), new Robot()]
movableObjects.forEach(object => object.move())

// Cau 30
console.log("---------------30--------------")
const school = new School(
	[new Student("An", 20, "A")],
	[new Teacher("Mai", 35, "TypeScript")]
)
school.displayInfo()