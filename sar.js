
// 1-masala
// class Player {
// 	constructor(name, age, height, weight) {
// 		this.name = name;
// 		this.age = age;
// 		this.height = height;
// 		this.weight = weight;
// 	}
	
// 	getAge() {
// 		return this.age;
// 	}

// 	getHeight() {
// 		return this.height;
// 	}
		
// 	getWeight() {
// 		return this.weight;
// 	}
// }
// let player1 = new Player("Ronaldo", 1987, 170, 72);
// console.log(player1.getAge());
// console.log(player1.getHeight());
// console.log(player1.getWeight());

// 2-masala

// class Calculator {
// 	add(a, b) {
// 		return a + b;
// 	}
// 	subtract(a, b) {
// 		return a - b;
// 	}
// 	multiply(a, b) {
// 		return a * b;
// 	}
// 	divide(a, b) {
// 		return a / b;
// 	}
// }
// let kalkulyator = new Calculator();
// console.log(kalkulyator.add(5, 3));        
// console.log(kalkulyator.subtract(10, 4));
// console.log(kalkulyator.multiply(6, 7));
// console.log(kalkulyator.divide(12, 4));



// 3-masala
// class Point {
// 	constructor(x, y) {
// 		this.x = x;
// 		this.y = y;
// 	}

// 	toString() {
// 		return (this.x, this.y);
// 	}
// }

// let pointA = new Point(1,2);
// let pointB = new Point(2,3);
// console.log(pointA.toString()); 
// console.log(pointB.toString());


// 4-masala
// class BasicPlan {
// 	static canyou = true;
// 	static youcan = true;
// 	static nmadir56 = 1;
// 	static bilmiman = true;
// 	static hechnarsa3 = false;
// 	static nmadir67 = false;
// 	static oylik = "$8.99";
// }

// class StandardPlan extends BasicPlan {
// 	static nmadir56 = 2;
// 	static nmadir3 = true;
// 	static nmadir = false;
// 	static oylik = "$12.99";
// }

// class PremiumPlan extends BasicPlan {
// 	static numOfDevices = 4;
// 	static nmadir3 = true;
// 	static nmadir = false;
// 	static oylik = "$12.99";
// }
// console.log(BasicPlan.canyou);
// console.log(StandardPlan.nmadir56);
// console.log(PremiumPlan.nmadir56);


// 5-masala
// class Employee {
// 	constructor (firstname, lastname) {
// 		this.firstname = firstname
// 		this.lastname = lastname
// 	}
// }
// let employee1 = new Employee("Sardor", "Muhammadiev");
// console.log(employee1.firstname);
// console.log(employee1.lastname);


// 6-masala
// class Person {
// 	constructor(name, age) {
// 		this.name = name;
// 		this.age = age;
// 	}

// 	compareAge(other) {
// 		// Write code here!
// 		if (this.age > other.age) {
// 			return `${this.name} is older than ${other.name}.`;
// 		} else if (this.age < other.age) {
// 			return `${this.name} is younger than ${other.name}.`;
// 		} else {
// 			return `${this.name} is the same age as ${other.name}.`;
// 		}
// 	}
// }
// let person1 = new Person("Sardor", 16);
// let person2 = new Person("Sarvar", 16);
// console.log(person1.compareAge(person2));


// 8-masala
// class Rectangle {
//     constructor(width, height) {
//         this.width = width;
//         this.height = height;
//     }
//     getArea() {
//         return this.width * this.height;
//     }
//     getPerimeter() {
//         return 2 * (this.width + this.height);
//     }
// }

// let rectangle = new Rectangle(5, 10);
// console.log(rectangle.getArea());      
// console.log(rectangle.getPerimeter());


// 9-masala
