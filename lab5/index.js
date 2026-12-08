import { Product } from "./models/Product.js";
import { Customer } from "./models/Customer.js";
import { Order } from "./models/Order.js";
import { Course } from "./models/Course.js";
import { Teacher } from "./models/Teacher.js";
import { Student } from "./models/Student.js";

// Варіант 2: Онлайн-магазин
const tablet = new Product("Планшет Apple iPad Air 11\"", 29400, "Планшети");
const ssd = new Product("SSD Samsung 990 PRO 2TB", 7600, "Накопичувачі");
const mic = new Product("Мікрофон Shure MV7+", 11800, "Аудіо");

const client = new Customer("Максим Сапіга", "m.sapiha@itcollege.lviv.ua");
const ord1 = new Order(401, [tablet, ssd]);
const ord2 = new Order(402, [mic]);

client.addOrder(ord1);
client.addOrder(ord2);

console.log("=== Варіант 2: Онлайн-магазин ===");
console.log(tablet.getInfo());
console.log(ssd.getInfo());
console.log(mic.getInfo());
console.log(client.getInfo());
console.log(client.viewOrders());

// Варіант 1: Система управління курсами
const mentor = new Teacher("Наталія Степанівна", 41);
const courseWeb = new Course("Web-програмування");
const courseCloud = new Course("Хмарні обчислення");

mentor.addCourse(courseWeb);
mentor.addCourse(courseCloud);

const s1 = new Student("Максим Сапіга", 19);
const s2 = new Student("Богдан Ткаченко", 19);

s1.enrollCourse(courseWeb);
s1.enrollCourse(courseCloud);
s2.enrollCourse(courseWeb);

console.log("\n=== Варіант 1: Система управління курсами ===");
console.log(mentor.getInfo());
console.log(s1.getInfo());
console.log(s2.getInfo());
console.log(courseWeb.getInfo());
console.log(courseCloud.getInfo());

if (typeof document !== "undefined") {
  const sOut = document.getElementById("out-store");
  if (sOut) {
    sOut.textContent = [
      "Асортимент:",
      `  • ${tablet.getInfo()}`,
      `  • ${ssd.getInfo()}`,
      `  • ${mic.getInfo()}`,
      "",
      `Покупець: ${client.getInfo()}`,
      "",
      "Замовлення:",
      client.viewOrders()
    ].join("\n");
  }

  const cOut = document.getElementById("out-courses");
  if (cOut) {
    cOut.textContent = [
      mentor.getInfo(),
      "",
      "Студенти:",
      `  • ${s1.getInfo()}`,
      `  • ${s2.getInfo()}`,
      "",
      "Курси:",
      `  • ${courseWeb.getInfo()}`,
      `  • ${courseCloud.getInfo()}`
    ].join("\n");
  }
}
