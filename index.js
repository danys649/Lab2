class Book {
  constructor(title, author, year) {
    this.title = title;
    this.author = author;
    this.year = year;
  }
}

class Library {
  constructor() {
    this.books = [];
  }

  addBook(book) {
    this.books.push(book);
    console.log(`📘 Додано книгу: "${book.title}" (${book.author}, ${book.year})`);
  }

  findBook(title) {
    const found = this.books.find(b => b.title.toLowerCase() === title.toLowerCase());
    if (found) {
      console.log(`🔎 Знайдено книгу: "${found.title}" автора ${found.author}`);
    } else {
      console.log(`❌ Книгу "${title}" не знайдено`);
    }
  }

  removeBook(title) {
    const index = this.books.findIndex(b => b.title.toLowerCase() === title.toLowerCase());
    if (index !== -1) {
      const removed = this.books.splice(index, 1);
      console.log(`🗑️ Видалено книгу: "${removed[0].title}"`);
    } else {
      console.log(`⚠️ Книгу "${title}" неможливо видалити — не знайдено`);
    }
  }

  listBooks() {
    if (this.books.length === 0) {
      console.log("📂 Бібліотека порожня.");
    } else {
      console.log("📚 Список книг:");
      this.books.forEach(b => console.log(`- "${b.title}" (${b.author}, ${b.year})`));
    }
  }
}

// --- Демонстрація ---
const library = new Library();
library.addBook(new Book("Тіні забутих предків", "Михайло Коцюбинський", 1911));
library.addBook(new Book("Кайдашева сім'я", "Іван Нечуй-Левицький", 1878));
library.listBooks();
library.findBook("Кайдашева сім'я");
library.removeBook("Тіні забутих предків");
library.listBooks();

  getBookCount() {
    console.log(`📖 У бібліотеці зараз ${this.books.length} книг(и).`);
  }

  library.getBookCount();

