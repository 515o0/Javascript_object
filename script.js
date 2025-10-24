// JavaScript
console.log('Hello world!');

const products = [
    { name: 'いちごケーキ', price: 1800, image: 'images/img01.png', inStock: true, isNew: false },
    { name: 'チョコプリン', price: 500, image: 'images/img02.png', inStock: false, isNew: true },
    { name: 'ミルクレープ', price: 900, image: 'images/img03.png', inStock: true, isNew: true },
    { name: 'ピンクマカロン', price: 400, image: 'images/img04.png', inStock: true, isNew: false },
    { name: 'ベリーパフェ', price: 1400, image: 'images/img05.png', inStock: true, isNew: true },
    { name: 'シュガードーナツ', price: 400, image: 'images/img06.png', inStock: false, isNew: false },
    { name: 'チョコケーキ', price: 2000, image: 'images/img07.png', inStock: true, isNew: false },
    { name: 'シュガークッキー', price: 300, image: 'images/img08.png', inStock: true, isNew: false },
    { name: 'バターロール', price: 600, image: 'images/img09.png', inStock: true, isNew: false },
    { name: 'チェリーパイ', price: 2500, image: 'images/img10.png', inStock: false, isNew: false },
    { name: 'やきプリン', price: 400, image: 'images/img11.png', inStock: true, isNew: true },
    { name: 'いちごタルト', price: 3100, image: 'images/img12.png', inStock: true, isNew: false }
];
    
console.log('商品配列:', products);
console.log('商品数:', products.length);
console.log('1番目の商品:', products[0]);
console.log('1番目の商品名:', products[0].name);

const productContainer = document.getElementById('product-container');
const showAllBtn = document.getElementById('show-all');
const filterPriceBtn = document.getElementById('filter-price');
const newBtn = document.getElementById('filter-new');
const filterStockBtn = document.getElementById('filter-stock');

// --- 関数：商品の配列を受け取って、画面にカードを表示する ---
function displayProducts(productArray) {
    productContainer.innerHTML = ''; // 表示エリアを一度空にする

    productArray.forEach(product => {
        // 在庫状況に応じて表示を変える
        const stockStatus = product.inStock ? '在庫あり' : '在庫なし';
         // 新商品バッジ
        const newBadge = product.isNew ? '<span class="new">NEW!</span>' : '';
        // カードのHTMLを文字列として組み立てる
        const cardHTML = `
            <div class="card">
                <img src="${product.image}" alt="${product.name}">
                <h2>${product.name} ${newBadge}</h2>
                <p class="price">¥${product.price.toLocaleString()}</p>
                <p class="stock">${stockStatus}</p>
            </div>
        `;
        // 組み立てたHTMLをコンテナに追加
        productContainer.insertAdjacentHTML('beforeend', cardHTML);
    });
}

//←ここにイベントを追加

showAllBtn.addEventListener('click', () => {
    displayProducts(products); // 全ての商品データをそのまま表示
});

filterPriceBtn.addEventListener('click', () => {
    // filterを使って、価格が2000円以下の商品だけを絞り込む
    const cheapProducts = products.filter(p => p.price <= 1000);
    displayProducts(cheapProducts); // 絞り込んだ結果を表示
});

newBtn.addEventListener('click', () => {
        // filterを使って、今月の新商品だけを絞り込む
    const newProducts = products.filter(p => p.isNew === true);
    displayProducts(newProducts);// 絞り込んだ結果を表示
});

filterStockBtn.addEventListener('click', () => {
    // filterを使って、在庫がある商品だけを絞り込む
    const stockProducts = products.filter(p => p.inStock === true);
    displayProducts(stockProducts); // 絞り込んだ結果を表示
});

displayProducts(products); // 初期表示

// --- ボタンの発光エフェクト（アクティブ切替） ---
const allButtons = document.querySelectorAll('.buttons button');
// クリックされたボタンだけをピンク発光に
allButtons.forEach(btn => {
btn.addEventListener('click', () => {
// 全ボタンのアクティブクラスを外す
allButtons.forEach(b => b.classList.remove('active'));
// 押したボタンにだけアクティブクラスを追加
btn.classList.add('active');
});
});