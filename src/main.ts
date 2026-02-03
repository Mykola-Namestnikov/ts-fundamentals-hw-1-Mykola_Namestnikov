import { Library } from "./library";
import { Book } from "./book";

const library = new Library();

function logSection(title: string): void {
  console.log(`\n=== ${title} ===`);
}

function logBooks(title: string): void {
  logSection(title);
  for (const b of library.listAll()) {
    console.log(b.getInfo());
  }
}

function logAvailable(title: string): void {
  logSection(title);
  for (const b of library.listAvailable()) {
    console.log(b.getInfo());
  }
}

// 1) Створюємо книги різних жанрів
const book1 = new Book({
  id: "b1",
  title: "The Hobbit",
  author: "J.R.R. Tolkien",
  year: 1937,
  genre: "fantasy",
});

const book2 = new Book({
  id: "b2",
  title: "1984",
  author: "George Orwell",
  year: 1949,
  genre: "dystopian",
});

const book3 = new Book({
  id: "b3",
  title: "A Brief History of Time",
  author: "Stephen Hawking",
  year: 1988,
  genre: "science",
});

// 2) Додаємо у бібліотеку
library.add(book1);
library.add(book2);
library.add(book3);

// 3) Виводимо всі книги
logBooks("All books (after add)");

// 4) Позичаємо одну книгу конкретній людині
console.log("\n→ Borrow book id=b1 by 'Alice'");
library.borrow("b1", "Alice");

// 5) Показуємо оновлений список — статус має бути [Borrowed by Alice]
logBooks("After borrowing book b1");
logAvailable("Available books");

// 6) Повертаємо книгу — статус має стати [Available]
console.log("\n→ Return book id=b1");
library.return("b1");
logBooks("After returning book b1");

// 7) Видаляємо одну книгу, показуємо фінальний список
console.log("\n→ Remove book id=b2");
library.remove("b2");
logBooks("Final state");

// ---- Додатково: демонстрація помилок (не обовʼязково, але корисно) ----

// Дубльований id → "Item already exists"
try {
  console.log("\n→ Try to add duplicate (id=b3): expect 'Item already exists'");
  library.add(book3);
} catch (e) {
  console.log("Expected error:", (e as Error).message);
}

// Позика неіснуючої → "Book not found"
try {
  console.log("\n→ Borrow missing id=missing: expect 'Book not found'");
  library.borrow("missing", "Bob");
} catch (e) {
  console.log("Expected error:", (e as Error).message);
}

// Повторне повернення available → "Already available"
try {
  console.log("\n→ Return b1 again: expect 'Already available'");
  library.return("b1");
} catch (e) {
  console.log("Expected error:", (e as Error).message);
}
