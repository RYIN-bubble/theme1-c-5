'use strict';

// 1. データ定義：食材名は重複させず、献立は登録済み食材のみを使う。
const ingredients = [
  { name: '豚肉', quantity: 200, unit: 'g' },
  { name: 'キャベツ', quantity: 0.5, unit: '玉' },
  { name: '卵', quantity: 6, unit: '個' },
  { name: '玉ねぎ', quantity: 2, unit: '個' },
  { name: 'もやし', quantity: 1, unit: '袋' }
];

const recipes = [
  { name: '豚肉とキャベツ炒め', ingredients: ['豚肉', 'キャベツ'] },
  { name: '豚肉とキャベツの蒸し物', ingredients: ['豚肉', 'キャベツ'] },
  { name: '卵焼き', ingredients: ['卵'] },
  { name: '豚肉ともやし炒め', ingredients: ['豚肉', 'もやし'] },
  { name: '玉ねぎの卵炒め', ingredients: ['玉ねぎ', '卵'] }
];

// 2. DOM参照：繰り返し取得せず、初回にまとめて取得する。
const ingredientForm = document.getElementById('ingredient-form');
const ingredientList = document.getElementById('ingredient-list');
const recipeResults = document.getElementById('recipe-results');
const ingredientTemplate = document.getElementById('ingredient-template');
const recipeTemplate = document.getElementById('recipe-template');

// 3. 検索処理：画面操作と分離し、食材の順序に依存しない判定を行う。
function searchRecipes(selectedIngredients) {
  const selected = new Set(selectedIngredients);

  // 未選択の場合は例外として全献立を返す。
  if (selected.size === 0) {
    return recipes;
  }

  return recipes.filter(recipe =>
    recipe.ingredients.every(ingredient => selected.has(ingredient))
  );
  
}

function getSelectedIngredients() {
  return new FormData(ingredientForm).getAll('ingredient');
}

const detailsDialog = document.getElementById('details-dialog');
const detailsForm = document.getElementById('details-form');
const detailsTitle = document.getElementById('details-title');

function openDetails(ingredient, quantityLabel) {
  detailsTitle.textContent = ingredient.name + 'の詳細';
  const fields = detailsForm.elements;
  fields.amount.value = ingredient.quantity === null ? '' : quantityLabel.textContent;
  fields.bestBefore.value = ingredient.bestBefore ?? '';
  fields.useBy.value = ingredient.useBy ?? '';
  fields.purchasedOn.value = ingredient.purchasedOn ?? '';

  detailsForm.onsubmit = event => {
    event.preventDefault();
    // 残量は単位を含めて自由に入力できる。
    ingredient.quantity = fields.amount.value.trim() || null;
    ingredient.unit = '';
    ingredient.bestBefore = fields.bestBefore.value;
    ingredient.useBy = fields.useBy.value;
    ingredient.purchasedOn = fields.purchasedOn.value;
    quantityLabel.textContent = ingredient.quantity ?? '未設定';
    detailsDialog.close();
  };
  detailsDialog.showModal();
}

document.getElementById('cancel-details').addEventListener('click', () => detailsDialog.close());

// 4. 表示処理：テンプレートから要素を生成し、一括でDOMを更新する。
function renderIngredients() {
  const fragment = document.createDocumentFragment();

  for (const ingredient of ingredients) {
    const item = ingredientTemplate.content.cloneNode(true);
    const checkbox = item.querySelector('input');
    checkbox.value = ingredient.name;
    checkbox.checked = false;
    const detailsButton = item.querySelector('.details-button');
    const quantityLabel = item.querySelector('.ingredient-quantity');
    detailsButton.setAttribute('aria-label', ingredient.name + 'の詳細');
    detailsButton.addEventListener('click', () => openDetails(ingredient, quantityLabel));
    const deleteButton = item.querySelector('.delete-button');
    deleteButton.setAttribute('aria-label', ingredient.name + 'を削除');
    deleteButton.addEventListener('click', () => {
      if (!window.confirm(ingredient.name + 'を削除しますか？')) return;

      ingredients.splice(ingredients.indexOf(ingredient), 1);
      deleteButton.closest('.ingredient-option').remove();
      if (ingredients.length === 0) {
        ingredientList.textContent = '食材がありません。';
      }
      renderRecipes(searchRecipes(getSelectedIngredients()));
    });
    item.querySelector('.ingredient-name').textContent = ingredient.name;
    item.querySelector('.ingredient-quantity').textContent =
      `${ingredient.quantity}${ingredient.unit}`;
    fragment.append(item);
  }

  ingredientList.replaceChildren(fragment);
}

function renderRecipes(matchedRecipes) {
  const fragment = document.createDocumentFragment();

  if (matchedRecipes.length === 0) {
    const message = document.createElement('p');
    message.className = 'empty-message';
    message.textContent = '一致する献立がありません。';
    fragment.append(message);
  } else {
    for (const recipe of matchedRecipes) {
      const card = recipeTemplate.content.cloneNode(true);
      card.querySelector('.recipe-name').textContent = recipe.name;
      card.querySelector('.recipe-ingredients').textContent =
        `必要な食材：${recipe.ingredients.join('、')}`;
      fragment.append(card);
    }
  }

  recipeResults.replaceChildren(fragment);
}

// 5. イベント処理：チェック変更時ではなく、ボタン押下時だけ検索する。
function handleSearch(event) {
  event.preventDefault();
  renderRecipes(searchRecipes(getSelectedIngredients()));
}

// 6. 初期化：リロードのたびに全チェックを解除し、全献立を表示する。
function initialize() {
  renderIngredients();
  renderRecipes(recipes);
  ingredientForm.addEventListener('submit', handleSearch);
}

initialize();
