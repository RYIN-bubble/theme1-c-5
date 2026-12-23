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
  { name: '玉ねぎの卵炒め', ingredients: ['玉ねぎ', '卵'] },
  
  // クックパッド掲載の1人分の熱量。検索対象は調味料を除く主な食材。
  { name: '小松菜とえのきの中華サラダ', ingredients: ['小松菜', 'えのき', 'ミニトマト'] },
  { name: '蒸し鶏とキャベツのポン酢がけ', ingredients: ['鶏むね肉', 'ねぎ', 'キャベツ'] },
  { name: 'ミックス野菜のオムレツ', ingredients: ['ミックスベジタブル', '卵'] },
  { name: '豆腐パンケーキ', ingredients: ['豆腐', 'ホットケーキミックス', '牛乳', '卵'] },
  { name: 'なすと豚ひき肉のスタミナ丼', ingredients: ['ご飯', 'なす', '豚ひき肉', '卵', 'ねぎ'] },
  { name: '揚げなすと薬味のそうめん', ingredients: ['そうめん', 'なす', 'オクラ', 'みょうが', '大葉', 'ミニトマト'] },
  { name: '豚の角煮丼', ingredients: ['豚の角煮', 'チンゲン菜', '卵', 'ご飯'] },
  { name: '豚ニラチヂミ', ingredients: ['豚ひき肉', '豚肉', 'ニラ', 'キムチ', '小麦粉', '片栗粉', '卵'] },
  { name: 'さんまの香味焼き', ingredients: ['さんま', '大葉', '大根', '米粉'] },
  { name: '小松菜のポタージュ', ingredients: ['小松菜', '玉ねぎ', 'じゃがいも', '牛乳'] },
  { name: 'カニカマと夏野菜のジュレ', ingredients: ['なす', 'ミニトマト', 'オクラ', 'コーン', 'カニカマ', '粉寒天'] },
  { name: 'きのこのペペロンチーノ風', ingredients: ['しめじ', 'エリンギ', 'しいたけ', 'にんにく'] },
  { name: '中華春雨サラダ', ingredients: ['春雨', 'きゅうり', 'ハム', '卵'] },
  { name: 'ゴーヤのおひたし', ingredients: ['ゴーヤ'] },
  { name: '枝豆とささみのおろし和え', ingredients: ['枝豆', '鶏ささみ', '大根'] },
  { name: 'ひじきと黒豆の炊き込みご飯', ingredients: ['ひじき', '黒豆', '油揚げ', 'にんじん', '米'] },
  { name: 'サンラータン', ingredients: ['チンゲン菜', 'にんじん', '豆腐', 'ねぎ', 'しいたけ', '卵'] },
  { name: 'ピーマンとちくわの煮物', ingredients: ['ピーマン', 'にんじん', 'ちくわ'] },
  { name: '鶏ひき肉のピーマン詰め', ingredients: ['ピーマン', '玉ねぎ', 'ねぎ', '鶏ひき肉', '卵'] },
  { name: '牛肉とごぼうの卵とじ丼', ingredients: ['ごぼう', '牛肉', '卵', 'ご飯', '三つ葉'] },
  { name: 'ミニトマトの冷製パスタ', ingredients: ['パスタ', 'ミニトマト', 'クレソン'] },
  { name: '糸こんにゃくのチャプチェ風', ingredients: ['糸こんにゃく', '豚肉', 'キムチ', 'にんじん', 'もやし', 'ピーマン', 'キャベツ', 'たけのこ'] },
  { name: '玉ねぎのステーキ', ingredients: ['玉ねぎ', 'ベーコン', 'にんにく', 'アスパラガス', 'ミニトマト'] },
  { name: 'じゃがいものチーズガレット', ingredients: ['じゃがいも', 'ハム', 'ウインナー', 'チーズ'] },
  { name: '夏野菜のラタトゥイユ', ingredients: ['なす', 'ズッキーニ', 'ピーマン', 'きゅうり', '玉ねぎ', 'トマト', 'にんにく'] },
  { name: '釜玉うどん', ingredients: ['うどん', '卵', '韓国のり', 'ねぎ'] },
  { name: '油揚げのピザ風', ingredients: ['油揚げ', 'チーズ', 'ミニトマト', 'ベーコン', 'なす'] },
  { name: 'イカとトマトの大葉炒め', ingredients: ['イカ', 'トマト', '大葉'] },
  { name: 'ホタテとほうれん草の炒め物', ingredients: ['ホタテ', 'ほうれん草', 'えのき', 'ねぎ'] },
  { name: 'かぼちゃとオクラのホイル焼き', ingredients: ['かぼちゃ', 'オクラ', '玉ねぎ', 'トマト', 'ベーコン'] },
  { name: '白菜と厚揚げの煮物', ingredients: ['白菜', '厚揚げ', '糸こんにゃく'] },
  { name: '大豆とじゃがいもの青のり和え', ingredients: ['じゃがいも', '大豆', '小麦粉', '青のり'] },
  { name: '甘酒フレンチトースト', ingredients: ['食パン', '卵', '甘酒'] },
  { name: 'さば缶パスタ', ingredients: ['パスタ', 'さば味噌煮缶', 'にんにく', 'ねぎ', '大葉'] },
  { name: '豚肉ともやしのキムチ風和え', ingredients: ['豚肉', 'もやし', 'ニラ'] },
  { name: '鶏もも肉のもやし添え', ingredients: ['鶏もも肉', 'もやし', '水菜', 'きゅうり', 'トマト'] },
  { name: 'ツナと玉ねぎの巾着', ingredients: ['玉ねぎ', 'ツナ', '油揚げ'] },
  { name: 'さつまいもの春巻き', ingredients: ['さつまいも', '牛乳', '春巻きの皮'] },
  { name: '白菜と豆腐のとろとろ煮', ingredients: ['白菜', '豆腐', 'カニカマ'] },
  { name: '切り干し大根のナポリタン', ingredients: ['切り干し大根', '玉ねぎ', 'ピーマン', 'ベーコン', 'チーズ'] },
  { name: '切り干し大根のツナサラダ', ingredients: ['切り干し大根', 'にんじん', 'ツナ', '枝豆'] },
  { name: 'えびとブロッコリーのオイスター煮', ingredients: ['えび', 'ブロッコリー'] },
  { name: 'オイルサーディンとブロッコリーのパスタ', ingredients: ['パスタ', 'ブロッコリー', 'パプリカ', 'オイルサーディン', 'にんにく'] },
  { name: 'ツナの冷や汁風', ingredients: ['ツナ', 'きゅうり', '豆腐', 'みょうが', '大葉'] },
  { name: '鶏むね肉となすのおろし和え', ingredients: ['鶏むね肉', 'なす'] },
  { name: '豚のみそ漬け', ingredients: ['豚肉'] },
  { name: 'ハムと玉ねぎのマリネ', ingredients: ['ハム', '玉ねぎ', 'ミニトマト'] },
  { name: 'ブリの照り焼き', ingredients: ['ブリ', 'ねぎ', 'エリンギ', 'パプリカ', '小麦粉'] },
  { name: 'もやしと小松菜のごま油和え', ingredients: ['もやし', '小松菜', 'キャベツ'] },
  { name: 'なすとカニカマのマリネ', ingredients: ['なす', 'カニカマ'] },
  { name: 'もやしともずくの和え物', ingredients: ['もやし', 'もずく酢', 'わかめ'] },
  { name: '鶏むね肉のゆずこしょう焼き', ingredients: ['鶏むね肉'] },
  { name: 'おから入りポテトサラダ', ingredients: ['じゃがいも', 'おからパウダー', 'にんじん', 'きゅうり', 'ハム'] },
  { name: '肉だんごと小松菜のパスタ', ingredients: ['パスタ', '肉だんご', 'チーズ', '小松菜'] },
  { name: '鶏ささみのオレンジマリネ', ingredients: ['鶏ささみ', '玉ねぎ', 'にんじん', 'ピーマン', 'オレンジ'] },
  { name: 'ツナとミックス野菜のピラフ', ingredients: ['米', 'ミックスベジタブル', 'ツナ'] },
  { name: 'まぐろとろろ丼', ingredients: ['ご飯', 'まぐろ', '大葉', 'みょうが', '長芋', '卵', 'ねぎ'] },
  { name: 'しらすとほうれん草のバター炒め', ingredients: ['ほうれん草', 'しめじ', 'しらす'] },
  { name: '春菊とツナのサラダ', ingredients: ['春菊', 'にんじん', '玉ねぎ', 'コーン', 'ツナ'] },
  { name: 'ごぼうと小松菜の中華和え', ingredients: ['ごぼう', 'にんじん', '小松菜'] },
  { name: '納豆の油揚げはさみ焼き', ingredients: ['油揚げ', '納豆', 'ねぎ', '長芋'] },
  { name: '生姜とニラのうどん', ingredients: ['うどん', 'ニラ', 'しょうが'] },
  { name: '鶏もも肉と春キャベツの和風炒め', ingredients: ['鶏もも肉', 'キャベツ'] },
  { name: 'ブロッコリーのシーフード炒め', ingredients: ['ブロッコリー', 'シーフードミックス'] },
  { name: 'もやしとパプリカのツナ和え', ingredients: ['もやし', 'ツナ', 'パプリカ'] },
  { name: '大根とわかめのキムチ和え', ingredients: ['大根', 'わかめ'] },
  { name: '豚肉の野菜きのこ巻き', ingredients: ['豚肉', 'にんじん', 'いんげん', 'エリンギ'] },
  { name: 'しいたけのチーズ焼き', ingredients: ['しいたけ', 'チーズ', 'ねぎ'] },
  { name: '枝豆と梅の炊き込みご飯', ingredients: ['米', '梅干し', '枝豆', 'しらす'] },
  { name: 'あさりとしいたけの佃煮', ingredients: ['あさり', 'しいたけ', 'しょうが'] }
];

// レシピにだけ登場する食材も選択できるようにする。
const registeredNames = new Set(ingredients.map(item => item.name));
for (const recipe of recipes) {
  for (const name of recipe.ingredients) {
    if (registeredNames.has(name)) continue;
    ingredients.push({ name, quantity: null, unit: '' });
    registeredNames.add(name);
  }
}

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
      ingredient.quantity === null ? '未設定' : `${ingredient.quantity}${ingredient.unit}`;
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
