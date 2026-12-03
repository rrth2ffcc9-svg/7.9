const compare = (a, b) => a.localeCompare(b);

let products = ['Яблоки', 'Арбуз', 'Книга', 'Кофе', 'Макароны', 'Молоко', 'Сахар'].toSorted(compare);

const buttons = document.querySelector('.buttons');
const productList = document.querySelector('.product-list');
const productTemplate = document.querySelector('.product-template');

const renderProducts = () => {
    const items = products.map((product) => {
        const item = productTemplate.content.cloneNode(true);
        item.querySelector('.product-item').textContent = product;
        return item;
    });
    productList.replaceChildren(...items);
};

const actions = {
    add: () => {
        const title = prompt('Введите название товара')?.trim();
        if (title === undefined) return;

        if (!title) {
            alert('Название товара не введено!');
            return;
        }

        products = [...products, title].toSorted(compare);
        renderProducts();
    }
};

buttons.addEventListener('click', (e) => {
    actions[e.target.dataset.type]?.();
});

renderProducts();
