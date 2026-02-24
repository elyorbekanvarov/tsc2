"use strict";
// 1 - masala
Object.defineProperty(exports, "__esModule", { value: true });
// type UserRole = "admin" | "user";
// interface User {
//   id: number;
//   name: string;
//   role: UserRole;
// }
// let users: User[] = [];
// function addUser(user: User) {
//   const exists = users.find((u) => u.id === user.id);
//   if (exists) {
//     return null;
//   }
//   users.push(user);
//   return user;
// }
// console.log(
//   addUser({
//     id: 1,
//     name: "Ali",
//     role: "admin",
//   }),
// );
// function getUserById(id: number): User | undefined {
//   return users.find((u) => u.id === id);
// }
// function updateUser(id: number, data: Partial<User>): User | null {
//   const index = users.findIndex((u) => u.id === id);
//   if (index === -1) {
//     return null;
//   }
//   users[index] = {
//     ...users[index],
//     ...data,
//   } as User;
//   return users[index];
// }
// updateUser(1, { name: "Vali" });
// console.log(users);
// function deleteUser(id: number): User | null {
//   const index = users.findIndex((u) => u.id === id);
//   if (index === -1) return null;
//   const deleted = users.splice(index, 1)[0]!;
//   return deleted;
// }
// deleteUser(1);
// console.log(users);
// 2 - masala
// interface Product {
//   id: number;
//   title: string;
//   price: number;
// }
// let products: Product[] = [];
// function addProduct(product: Product): Product | null {
//   const exists = products.find((p) => p.id === product.id);
//   if (exists) return null;
//   products.push(product);
//   return product;
// }
// function getProducts(): Product[] {
//   return products;
// }
// function updatePrice(id: number, price: number): Product | null {
//   const product = products.find((p) => p.id === id);
//   if (!product) return null;
//   product.price = price;
//   return product;
// }
// function deleteProduct(id: number): Product | null {
//   const index = products.findIndex((p) => p.id === id);
//   if (index === -1) return null;
//   const deleted = products[index]!;
//   products.splice(index, 1);
//   return deleted;
// }
// 3 - masala
// type StudentStatus = "active" | "inactive";
// interface Student {
//   id: number;
//   name: string;
//   status: StudentStatus;
// }
// let students: Student[] = [];
// function createStudent(student: Student): void {
//   students.push(student);
// }
// function getAllStudents(): Student[] {
//   return students;
// }
// function getStudentById(id: number): Student | undefined {
//   return students.find((student) => student.id === id);
// }
// function updateStudent(
//   id: number,
//   updatedData: Partial<Student>,
// ): Student | undefined {
//   const student = students.find((s) => s.id === id);
//   if (student) {
//     Object.assign(student, updatedData);
//     return student;
//   }
//   return undefined;
// }
// function deleteStudent(id: number): boolean {
//   const index = students.findIndex((s) => s.id === id);
//   if (index !== -1) {
//     students.splice(index, 1);
//     return true;
//   }
//   return false;
// }
// createStudent({ id: 1, name: "Ali", status: "active" });
// createStudent({ id: 2, name: "Vali", status: "inactive" });
// console.log(getAllStudents());
// updateStudent(1, { status: "inactive" });
// deleteStudent(2);
// console.log(getAllStudents());
// 4 - masala
// interface Todo {
//   id: number;
//   title: string;
//   completed: boolean;
// }
// let todos: Todo[] = [];
// function addTodo(todo: Todo) {
//   todos.push(todo);
//   return todo;
// }
// function getTodos(): Todo[] {
//   return todos;
// }
// function toggleTodo(id: number): Todo | undefined {
//   const todo = todos.find((t) => t.id === id);
//   if (todo) {
//     todo.completed = !todo.completed;
//     return todo;
//   }
//   return undefined;
// }
// function deleteTodo(id: number): boolean {
//   const index = todos.findIndex((t) => t.id === id);
//   if (index !== -1) {
//     todos.slice(index, 1);
//     return true;
//   }
//   return false;
// }
// addTodo({ id: 1, title: "Salom", completed: false });
// addTodo({ id: 2, title: "Xayr", completed: false });
// console.log(getTodos());
// toggleTodo(1);
// deleteTodo(2);
// console.log(getTodos());
// 5 - masala
// interface Book {
//   id: number;
//   title: string;
//   author: string;
// }
// let books: Book[] = [];
// function addBook(book: Book): Book {
//   books.push(book);
//   return book;
// }
// function getBook(): Book[] {
//   return books;
// }
// function updateAuthor(id: number, newAuthor: string): Book | null {
//   const book = books.find((b) => b.id === id);
//   if (!book) return null;
//   book.author = newAuthor;
//   return book;
// }
// function deleteBook(id: number): boolean {
//   const index = books.findIndex((b) => b.id === id);
//   if (index === -1) return false;
//   books.splice(index, 1);
//   return true;
// }
// 6 - masala
// interface Employee {
//   id: number;
//   name: string;
//   salary: number;
// }
// const employes: Employee[] = [];
// function addEmployes(employe: Employee) {
//   employes.push(employe);
//   return employe;
// }
// function updateSalary(id: number, newSalary: number): Employee | null {
//   const employe = employes.find((s) => s.id === id);
//   if (!employe) return null;
//   employe.salary = newSalary;
//   return employe;
// }
// function deleteEmploye(id: number): boolean {
//   let index = employes.findIndex((e) => e.id === id);
//   if (index === -1) return false;
//   employes.splice(index, 1);
//   return true;
// }
// 7 - masala
// interface Category {
//   id: number;
//   name: string;
// }
// let categories: Category[] = [];
// function addCategory(category: Category) {
//   categories.push(category);
//   return category;
// }
// function renameCategory(id: number, newName: string): Category | null {
//   const category = categories.find((c) => c.id === id);
//   if (!category) return null;
//   category.name = newName;
//   return category;
// }
// function deleteCategory(id: number): boolean {
//   const index = categories.findIndex((c) => c.id === id);
//   if (index === -1) {
//     categories.splice(index, 1);
//     return true;
//   }
// }
// 8 - masala
// type OrderStatus = "new" | "paid" | "cancelled";
// interface Order {
//   id: number;
//   status: OrderStatus;
// }
// let orders: Order[] = [];
// function addOrder(order: Order): Order {
//   orders.push(order);
//   return order;
// }
// function getOrders(): Order[] {
//   return orders;
// }
// function updateOrderStatus(id: number, newStatus: OrderStatus): Order | null {
//   const order = orders.find((o) => o.id === id);
//   if (!order) return null;
//   order.status = newStatus;
//   return order;
// }
// function deleteOrder(id: number): boolean {
//   const index = orders.findIndex((o) => o.id === id);
//   if (index === -1) {
//     orders.splice(index, 1);  
//     return true;
//   }
// }
// 9 - masala
// interface Comment {
//   id: number;
//   text: string;
// }
// let comments: Comment[] = [];
// function addComment(comment: Comment): Comment {
//   comments.push(comment);
//   return comment;
// }
// function getComments(): Comment[] {
//   return comments;
// }
// function updateComment(id: number, newText: string): Comment | null {
//   const comment = comments.find(c => c.id === id);
//   if (!comment) return null;
//   comment.text = newText;
//   return comment;
// }
// function deleteComment(id: number): boolean {
//   const index = comments.findIndex(c => c.id === id);
//   if (index === -1) return false;
//   comments.splice(index, 1);
//   return true;
// }
// addComment({ id: 1, text: "Hello world" });
// updateComment(1, "Hello TypeScript");
// deleteComment(1);
// console.log(getComments());
// 10 - masala
// type AuthStatus = "loggedIn" | "loggedOut";
// interface AuthUser {
//   id: number;
//   email: string;
//   status: AuthStatus;
// }
// let authUsers: AuthUser[] = [];
// function addAuthUser(user: AuthUser): AuthUser {
//   authUsers.push(user);
//   return user;
// }
// function getAuthUsers(): AuthUser[] {
//   return authUsers;
// }
// function updateAuthStatus(id: number, newStatus: AuthStatus): AuthUser | null {
//   const user = authUsers.find(u => u.id === id);
//   if (!user) return null;
//   user.status = newStatus;
//   return user;
// }
// function deleteAuthUser(id: number): boolean {
//   const index = authUsers.findIndex(u => u.id === id);
//   if (index === -1) return false;
//   authUsers.splice(index, 1);
//   return true;
// }
// addAuthUser({ id: 1, email: "ali@example.com", status: "loggedOut" });
// updateAuthStatus(1, "loggedIn");
// deleteAuthUser(1);
// console.log(getAuthUsers());
//# sourceMappingURL=index.js.map