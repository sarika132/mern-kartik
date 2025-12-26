// Distructing is important

// it work as mirror image just opposite
const originalString = "javascript";


const n = originalString.split('');
// ['j', 'a', 'v', 'a', 's', 'c', 'r', 'i', 'p', 't']
const m = n.reduce((p, n) => {
  // p=j n=a
  // avaj
  return n + p;
})
console.log(m);



const persons = ['ram', 'hari', 'shyam'];
const [a, b, c] = persons;
// const a = persons[0];
// const b = persons[1];
// const c = persons[2];

// Object : it is used to store data{String} in keyname
// spread, destructure

const person= {
    name:'Sarika',
    age:21,
    study:'Bsc.hons {computing}',
    address: {
    city: 'Nepal',
    street: 'Main Street',
    number: 123 
  },
  sleep: () => {
    console.log('person is sleeping');
  }
};

//  It is used to find  value of key on object
// person.job = 'Dev';
// person.age = 100;
// console.log(person['address']);


// It is used to delete and return the output
const persono = {
  name: 'John',
  age: 90,
  habits: ['eat', 'sleep', 'code'],
  address: {
    city: 'New York',
    street: 'Main Street',
    number: 123
  },
  sleep: () => {
    console.log('person is sleeping');
  }
};

person.job = 'Dev';
person.age = 100;
delete person.sleep;
console.log(person);


// 
/*
primitive types
string
number
boolean
null
undefined
----------------------------
reference types
array
object
function
*/


// spread, destructing

const person = {
  name: 'John',
  age: 90,
  habits: ['eat', 'sleep', 'code'],
};

const fields = ['page', 'search', 'sort'];

const obje = {
  page: 1,
  search: 'hello',
  sort: 'ascending',
  rating: 5,
  title: 'great'
};

const copyObject = { ...person, m: 9, age: 100 };

console.log(copyObject);


// Classwork
const classwork = {
  name: 'Sarika',
  age: 21,
  habits: ['eat', 'sleep', 'code'],
};

const field = ['page', 'search', 'sort'];

const obj = {
  page: 1,
  search: 'hello',
  sort: 'ascending',
  rating: 5,
  title: 'great'
};

const CopyObject = { ...classwork, m: 9, age: 20 };
delete classwork.sleep;
console.log(CopyObject);


// this is used create new functionn as before so this is called function constructor
// It used this keyword to return many function
 function User(name, age) {
  this.name = name;
  this.age = age;
}

const user1 = new User('ram', 90);
const user2 = new User('shyam', 100);
console.log(user1, user2);

// Function constructor of car
function Car(Name,Model) {
    this.name= Name;
    this.model= Model;
}
const car1 = new Car('Toyta', 'Black');
const car2 = new Car('Corolla', 'Gray');
console.log(car1, car2);


// Array data object
const persons = [
  {
    id: 1, 
    name: "John",
    gender: "male",
    age: 30
  },
  {
    id: 2, 
    name: "Jane",
    gender: "female",
    age: 25
  },
  {
    id: 3, 
    name: "Bob",
    gender: "male",
    age: 35
  },
  {
    id: 4, 
    name: "Alice",
    gender: "female",
    age: 28
  }
];
// First Person(John)
console.log(persons[0]);

// For female data
const female = persons.filter(persons => persons.gender === "female")
console.log(female);

// For name only
const personNames = persons.map((person) => {
  return person.name
});
console.log(personNames);

// For finding the using and return and rename map is used it rename the object

/*
primitive types
string
number
boolean
null
undefined
----------------------------
reference types
array
object
function
*/


// spread, destructing


const persons = [
  {
    id: 1,
    name: "John",
    gender: "male",
    age: 30
  },
  {
    id: 2,
    name: "Jane",
    gender: "female",
    age: 25
  },
];

const somes = persons.map(({ age, id, name, gender }) => {
  console.log(gender);
});
const person = {
  name: 'Max',
  age: 23,
  habits: ['sleep', 'dance'],
  address: {
    city: 'New York',
    country: 'USA',
    obj: {
      nam: 'Max'
    }
  }
}

const { name, habits, address } = person;

// const { address: { city, country, obj: { nam } }, age, habits: [a, b], name } = person;


// Undefine saftey  it helps to safe from crash and return undefine
let c;
// c = {
//   id: 1,
//   name: 'ram'
// };

console.log(?c.name);

// 
/*
primitive types
string
number
boolean
null
undefined
----------------------------
reference types
array
object
function
*/


// spread, destructing


const persons = [
  {
    id: 1,
    name: "John",
    gender: "male",
    age: 30
  },
  {
    id: 2,
    name: "Jane",
    gender: "female",
    age: 25
  },
];

const somes = persons.map(({ age, id, name, gender }) => {
  return gender;
});
console.log(somes);
const person = {
  name: 'Max',
  age: 23,
  habits: ['sleep', 'dance'],
  address: {
    city: 'New York',
    country: 'USA',
    obj: {
      nam: 'Max'
    }
  }
}

const { name, habits, address } = person;

// const { address: { city, country, obj: { nam } }, age, habits: [a, b], name } = person;



// Used to return the defult value on object
// Function  spread, Destruction
const func = (name = 'ram', age = 23) => {
  console.log(name, age);
}
func('shyam', 100);


// Rest operator
// it is used to return the remaning value after the key given values. it is only used on end ro return it remaining value only
const funct = (name, a, b, ...args) => {
  console.log(args);
}
funct('ram', 11, 22, 33, 44, 55, 66, 77, 88, 99);


// changing class to object




// Car Question using Constructor
class Car{
  constructor(name, model) {
    this.name = name;
    this.model = model;
  }}
const car1 = new Car('Toyta', 'Black');
const car2 = new Car('Corolla', 'Gray');
console.log(car1, car2);


// Bank Question using Constructor
class Bank{
  constructor(name, type) {
    this.name = name;
    this.type = type;
  }}
const bank1 = new Bank('Global', 'Commercial Bank');
const bank2 = new Bank('Lumbini', 'Development Bank');
console.log(bank1, bank2);


// Find the given question solution from the given data.
const users = [
  { id: 1, name: "Rabin", age: 25, role: "admin", active: true },
  { id: 2, name: "Sita", age: 22, role: "admin", active: false },
  { id: 3, name: "Hari", age: 30, role: "user", active: true },
  { id: 4, name: "Gita", age: 28, role: "moderator", active: true },
  { id: 5, name: "Ram", age: 20, role: "user", active: false }
];
// Get all user names as an array.
const usersname = users.map(user => user.name)
console.log(usersname); 

// Find the user whose id is 3.
const usersid = users.find( user=> user.id===3)
console.log(usersid); 

// Get all users with role "user".
const usersonly = users.filter( user=> user.role==='user')
console.log(usersonly);

// Check if at least one user is inactive.
const inactiveuser = users.some( user=> !user.active);
console.log(inactiveuser);

// Count how many users are active.
const active = users.filter( user => user.active).length;
console.log(active);

// Get an array of users older than 25.
const usersage = users.filter( user=> user.age>=25)
console.log(usersage);

// Create a new array where each user has an extra field isAdult (true if age ≥ 18).
const usersisAdult = users.map(user => ({...user,  isAdult: user.age >= 18}));
console.log(usersisAdult);


// Remove the user whose id is 2.
const userid = users.filter(user=>user.id!==2)
console.log(userid); 

// Find the average age of all users.
const average = users.reduce((Sum , user) => Sum+user.age ,0 )/ users.length;
console.log(average);

// Get the first inactive user.
const inactive = users.find( user=> !user.active)
console.log(inactive);

// Check if all admins are active.
const users = [
  { id: 1, name: "Rabin", age: 25, role: "admin", active: true },
  { id: 2, name: "Rabin", age: 25, role: "admin", active: false },
  { id: 3, name: "Sita", age: 22, role: "user", active: false },
  { id: 4, name: "Hari", age: 30, role: "user", active: true },
  { id: 5, name: "Gita", age: 28, role: "moderator", active: true },
  { id: 6, name: "Ram", age: 20, role: "user", active: false }
];


//Check if all admins are active

let totalAdmin = 0;
let totalAdminAndActive = 0;

users.forEach((user) => {
  if (user.role === "admin" && user.active === true) {
    totalAdminAndActive++;
  }
  if (user.role === "admin") {
    totalAdmin++;
  }

})

console.log(totalAdmin);
console.log(totalAdminAndActive);




// Get only the names of active users.

// Sort users by age in ascending order.
// Convert the array into an object where keys are id and values are user objects.

// Group users by their role.
const groupUser = [];
users.forEach((user) => {
  groupUser.push({
    [user.role]: user
  });
})

const userGroup = [];
const moderatorGroup = []
const adminGroup = []

groupUser.forEach((userObj) => {
  if (userObj.user) {
    userGroup.push(userObj);
  } else if (userObj.moderator) {
    moderatorGroup.push(userObj)
  } else {
    adminGroup.push(userObj)
  }
})
console.log([userGroup, moderatorGroup, adminGroup]);




