const books = ['Мастер и Маргарита', 'Гарри Поттер', 'Над пропастью во ржи', 'Властелин колец', 'Дюна'];

const buttons = document.querySelector('.buttons');
const bookList = document.querySelector('.book-list');
const bookTemplate = document.querySelector('.book-template');

const createBook = (title) => {
    const book = bookTemplate.content.cloneNode(true);
    book.querySelector('.book-item').textContent = title;
    return book;
};

const actions = {
    add: () => {
        const title = prompt('Введите название книги')?.trim();
        if (title === undefined) return;

        if (!title) {
            alert('Название книги не введено!');
            return;
        }

        books.push(title);
        bookList.append(createBook(title));
    },
    search: () => {
        const query = prompt('Введите название книги для поиска')?.trim();
        if (query === undefined) return;

        const index = books.findIndex((book) => book.localeCompare(query, 'ru', { sensitivity: 'base' }) === 0);
        bookList.querySelector('.found')?.classList.remove('found');

        if (index === -1) {
            alert('Книга не найдена!');
            return;
        }

        bookList.children[index].classList.add('found');
    }
};

buttons.addEventListener('click', (e) => {
    actions[e.target.dataset.type]?.();
});

bookList.replaceChildren(...books.map((title) => createBook(title)));
