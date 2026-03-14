// function identity(arg: number): number;
// function identity(arg: string | number): string | number;
// function identity(arg: unknown): unknown {
//     return arg;
// }
// function identity(arg: any): any {
//     return arg;
// }
// function identity<Type>(arg: Type): Type {
//     return arg;
// }
// function identity<T>(arg: T): T {
//     return arg;
// }
// let firstname = identity<string>("Jamolbek");
// console.log(firstname);
// interface Product {
//     readonly id: number;
//     title: string;
//     price: number;
// }
// class ShoppingCart<T extends Product> {
//     private items: T[] = [];
//     addItem(item: T) {
//         this.items.push(item);
//     }
//     calculateTotal() {
//         return this.items.reduce((total, item) => total + item.price, 0);
//     }
// }
// const cart = new ShoppingCart<Product>();
// cart.addItem({
//     id: 1,
//     title: "Phone",
//     price: 500
// });
// cart.addItem({
//     id: 2,
//     title: "Laptop",
//     price: 1200
// });
// console.log(cart.calculateTotal());
// interface XProduct extends Product {
//     description: string;
// }
// const product1: XProduct = {
//     id: 1,
//     title: "Phone",
//     price: 1200,
//     description: "Phone 17 Pro Max"
// };
// // console.log(product1);
// const shoppingCart = new ShoppingCart<XProduct>();
// shoppingCart.addItem(product1);
// console.log(shoppingCart);
import { add } from "./math.js";
const result = add(5, 10);
//# sourceMappingURL=app.js.map