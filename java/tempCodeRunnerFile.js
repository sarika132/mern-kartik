const users = [
  { id: 1, name: "Rabin", age: 25, role: "admin", active: true },
  { id: 2, name: "Ra", age: 25, role: "admin", active: false },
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