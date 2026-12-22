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
  { name: '小松菜とえのきの中華サラダ', ingredients: ['小松菜', 'えのき', 'ミニトマト'], kcalPerServing: 33, sourceUrl: 'https://cookpad.com/jp/recipes/17320108' },
  { name: '蒸し鶏とキャベツのポン酢がけ', ingredients: ['鶏むね肉', 'ねぎ', 'キャベツ'], kcalPerServing: 281, sourceUrl: 'https://cookpad.com/jp/recipes/19545006' },
  { name: 'ミックス野菜のオムレツ', ingredients: ['ミックスベジタブル', '卵'], kcalPerServing: 405, sourceUrl: 'https://cookpad.com/jp/recipes/19624094' },
  { name: '豆腐パンケーキ', ingredients: ['豆腐', 'ホットケーキミックス', '牛乳', '卵'], kcalPerServing: 375, sourceUrl: 'https://cookpad.com/jp/recipes/19695277' },
  { name: 'なすと豚ひき肉のスタミナ丼', ingredients: ['ご飯', 'なす', '豚ひき肉', '卵', 'ねぎ'], kcalPerServing: 1261, sourceUrl: 'https://cookpad.com/jp/recipes/19815934' },
  { name: '揚げなすと薬味のそうめん', ingredients: ['そうめん', 'なす', 'オクラ', 'みょうが', '大葉', 'ミニトマト'], kcalPerServing: 249, sourceUrl: 'https://cookpad.com/jp/recipes/19827006' },
  { name: '豚の角煮丼', ingredients: ['豚の角煮', 'チンゲン菜', '卵', 'ご飯'], kcalPerServing: 469, sourceUrl: 'https://cookpad.com/jp/recipes/19916246' },
  { name: '豚ニラチヂミ', ingredients: ['豚ひき肉', '豚肉', 'ニラ', 'キムチ', '小麦粉', '片栗粉', '卵'], kcalPerServing: 591, sourceUrl: 'https://cookpad.com/jp/recipes/19995067' },
  { name: 'さんまの香味焼き', ingredients: ['さんま', '大葉', '大根', '米粉'], kcalPerServing: 317, sourceUrl: 'https://cookpad.com/jp/recipes/20117681' },
  { name: '小松菜のポタージュ', ingredients: ['小松菜', '玉ねぎ', 'じゃがいも', '牛乳'], kcalPerServing: 121, sourceUrl: 'https://cookpad.com/jp/recipes/20168831' },
  { name: 'カニカマと夏野菜のジュレ', ingredients: ['なす', 'ミニトマト', 'オクラ', 'コーン', 'カニカマ', '粉寒天'], kcalPerServing: 29, sourceUrl: 'https://cookpad.com/jp/recipes/20182306' },
  { name: 'きのこのペペロンチーノ風', ingredients: ['しめじ', 'エリンギ', 'しいたけ', 'にんにく'], kcalPerServing: 43, sourceUrl: 'https://cookpad.com/jp/recipes/20182399' },
  { name: '中華春雨サラダ', ingredients: ['春雨', 'きゅうり', 'ハム', '卵'], kcalPerServing: 114, sourceUrl: 'https://cookpad.com/jp/recipes/20209879' },
  { name: 'ゴーヤのおひたし', ingredients: ['ゴーヤ'], kcalPerServing: 18, sourceUrl: 'https://cookpad.com/jp/recipes/20216671' },
  { name: '枝豆とささみのおろし和え', ingredients: ['枝豆', '鶏ささみ', '大根'], kcalPerServing: 85, sourceUrl: 'https://cookpad.com/jp/recipes/20252142' },
  { name: 'ひじきと黒豆の炊き込みご飯', ingredients: ['ひじき', '黒豆', '油揚げ', 'にんじん', '米'], kcalPerServing: 632, sourceUrl: 'https://cookpad.com/jp/recipes/20548959' },
  { name: 'サンラータン', ingredients: ['チンゲン菜', 'にんじん', '豆腐', 'ねぎ', 'しいたけ', '卵'], kcalPerServing: 103, sourceUrl: 'https://cookpad.com/jp/recipes/20604735' },
  { name: 'ピーマンとちくわの煮物', ingredients: ['ピーマン', 'にんじん', 'ちくわ'], kcalPerServing: 101, sourceUrl: 'https://cookpad.com/jp/recipes/20642956' },
  { name: '鶏ひき肉のピーマン詰め', ingredients: ['ピーマン', '玉ねぎ', 'ねぎ', '鶏ひき肉', '卵'], kcalPerServing: 220, sourceUrl: 'https://cookpad.com/jp/recipes/20643220' },
  { name: '牛肉とごぼうの卵とじ丼', ingredients: ['ごぼう', '牛肉', '卵', 'ご飯', '三つ葉'], kcalPerServing: 676, sourceUrl: 'https://cookpad.com/jp/recipes/20731615' },
  { name: 'ミニトマトの冷製パスタ', ingredients: ['パスタ', 'ミニトマト', 'クレソン'], kcalPerServing: 507, sourceUrl: 'https://cookpad.com/jp/recipes/20732282' },
  { name: '糸こんにゃくのチャプチェ風', ingredients: ['糸こんにゃく', '豚肉', 'キムチ', 'にんじん', 'もやし', 'ピーマン', 'キャベツ', 'たけのこ'], kcalPerServing: 223, sourceUrl: 'https://cookpad.com/jp/recipes/20755769' },
  { name: '玉ねぎのステーキ', ingredients: ['玉ねぎ', 'ベーコン', 'にんにく', 'アスパラガス', 'ミニトマト'], kcalPerServing: 365, sourceUrl: 'https://cookpad.com/jp/recipes/20759363' },
  { name: 'じゃがいものチーズガレット', ingredients: ['じゃがいも', 'ハム', 'ウインナー', 'チーズ'], kcalPerServing: 816, sourceUrl: 'https://cookpad.com/jp/recipes/20895671' },
  { name: '夏野菜のラタトゥイユ', ingredients: ['なす', 'ズッキーニ', 'ピーマン', 'きゅうり', '玉ねぎ', 'トマト', 'にんにく'], kcalPerServing: 141, sourceUrl: 'https://cookpad.com/jp/recipes/20930081' },
  { name: '釜玉うどん', ingredients: ['うどん', '卵', '韓国のり', 'ねぎ'], kcalPerServing: 366, sourceUrl: 'https://cookpad.com/jp/recipes/21019383' },
  { name: '油揚げのピザ風', ingredients: ['油揚げ', 'チーズ', 'ミニトマト', 'ベーコン', 'なす'], kcalPerServing: 241, sourceUrl: 'https://cookpad.com/jp/recipes/21084465' },
  { name: 'イカとトマトの大葉炒め', ingredients: ['イカ', 'トマト', '大葉'], kcalPerServing: 75, sourceUrl: 'https://cookpad.com/jp/recipes/21212497' },
  { name: 'ホタテとほうれん草の炒め物', ingredients: ['ホタテ', 'ほうれん草', 'えのき', 'ねぎ'], kcalPerServing: 155, sourceUrl: 'https://cookpad.com/jp/recipes/21386821' },
  { name: 'かぼちゃとオクラのホイル焼き', ingredients: ['かぼちゃ', 'オクラ', '玉ねぎ', 'トマト', 'ベーコン'], kcalPerServing: 105, sourceUrl: 'https://cookpad.com/jp/recipes/21450738' },
  { name: '白菜と厚揚げの煮物', ingredients: ['白菜', '厚揚げ', '糸こんにゃく'], kcalPerServing: 298, sourceUrl: 'https://cookpad.com/jp/recipes/21452015' },
  { name: '大豆とじゃがいもの青のり和え', ingredients: ['じゃがいも', '大豆', '小麦粉', '青のり'], kcalPerServing: 151, sourceUrl: 'https://cookpad.com/jp/recipes/21508218' },
  { name: '甘酒フレンチトースト', ingredients: ['食パン', '卵', '甘酒'], kcalPerServing: 465, sourceUrl: 'https://cookpad.com/jp/recipes/21540713' },
  { name: 'さば缶パスタ', ingredients: ['パスタ', 'さば味噌煮缶', 'にんにく', 'ねぎ', '大葉'], kcalPerServing: 664, sourceUrl: 'https://cookpad.com/jp/recipes/21562234' },
  { name: '豚肉ともやしのキムチ風和え', ingredients: ['豚肉', 'もやし', 'ニラ'], kcalPerServing: 199, sourceUrl: 'https://cookpad.com/jp/recipes/21581465' },
  { name: '鶏もも肉のもやし添え', ingredients: ['鶏もも肉', 'もやし', '水菜', 'きゅうり', 'トマト'], kcalPerServing: 341, sourceUrl: 'https://cookpad.com/jp/recipes/21583069' },
  { name: 'ツナと玉ねぎの巾着', ingredients: ['玉ねぎ', 'ツナ', '油揚げ'], kcalPerServing: 245, sourceUrl: 'https://cookpad.com/jp/recipes/21618793' },
  { name: 'さつまいもの春巻き', ingredients: ['さつまいも', '牛乳', '春巻きの皮'], kcalPerServing: 337, sourceUrl: 'https://cookpad.com/jp/recipes/21639284' },
  { name: '白菜と豆腐のとろとろ煮', ingredients: ['白菜', '豆腐', 'カニカマ'], kcalPerServing: 95, sourceUrl: 'https://cookpad.com/jp/recipes/21650952' },
  { name: '切り干し大根のナポリタン', ingredients: ['切り干し大根', '玉ねぎ', 'ピーマン', 'ベーコン', 'チーズ'], kcalPerServing: 156, sourceUrl: 'https://cookpad.com/jp/recipes/21671531' },
  { name: '切り干し大根のツナサラダ', ingredients: ['切り干し大根', 'にんじん', 'ツナ', '枝豆'], kcalPerServing: 199, sourceUrl: 'https://cookpad.com/jp/recipes/21671669' },
  { name: 'えびとブロッコリーのオイスター煮', ingredients: ['えび', 'ブロッコリー'], kcalPerServing: 75, sourceUrl: 'https://cookpad.com/jp/recipes/21692164' },
  { name: 'オイルサーディンとブロッコリーのパスタ', ingredients: ['パスタ', 'ブロッコリー', 'パプリカ', 'オイルサーディン', 'にんにく'], kcalPerServing: 503, sourceUrl: 'https://cookpad.com/jp/recipes/21694344' },
  { name: 'ツナの冷や汁風', ingredients: ['ツナ', 'きゅうり', '豆腐', 'みょうが', '大葉'], kcalPerServing: 146, sourceUrl: 'https://cookpad.com/jp/recipes/21694472' },
  { name: '鶏むね肉となすのおろし和え', ingredients: ['鶏むね肉', 'なす'], kcalPerServing: 244, sourceUrl: 'https://cookpad.com/jp/recipes/21695030' },
  { name: '豚のみそ漬け', ingredients: ['豚肉'], kcalPerServing: 286, sourceUrl: 'https://cookpad.com/jp/recipes/21746981' },
  { name: 'ハムと玉ねぎのマリネ', ingredients: ['ハム', '玉ねぎ', 'ミニトマト'], kcalPerServing: 148, sourceUrl: 'https://cookpad.com/jp/recipes/21748210' },
  { name: 'ブリの照り焼き', ingredients: ['ブリ', 'ねぎ', 'エリンギ', 'パプリカ', '小麦粉'], kcalPerServing: 289, sourceUrl: 'https://cookpad.com/jp/recipes/21858608' },
  { name: 'もやしと小松菜のごま油和え', ingredients: ['もやし', '小松菜', 'キャベツ'], kcalPerServing: 178, sourceUrl: 'https://cookpad.com/jp/recipes/21859724' },
  { name: 'なすとカニカマのマリネ', ingredients: ['なす', 'カニカマ'], kcalPerServing: 41, sourceUrl: 'https://cookpad.com/jp/recipes/22119696' },
  { name: 'もやしともずくの和え物', ingredients: ['もやし', 'もずく酢', 'わかめ'], kcalPerServing: 32, sourceUrl: 'https://cookpad.com/jp/recipes/22222307' },
  { name: '鶏むね肉のゆずこしょう焼き', ingredients: ['鶏むね肉'], kcalPerServing: 123, sourceUrl: 'https://cookpad.com/jp/recipes/22266300' },
  { name: 'おから入りポテトサラダ', ingredients: ['じゃがいも', 'おからパウダー', 'にんじん', 'きゅうり', 'ハム'], kcalPerServing: 107, sourceUrl: 'https://cookpad.com/jp/recipes/22288444' },
  { name: '肉だんごと小松菜のパスタ', ingredients: ['パスタ', '肉だんご', 'チーズ', '小松菜'], kcalPerServing: 649, sourceUrl: 'https://cookpad.com/jp/recipes/22554595' },
  { name: '鶏ささみのオレンジマリネ', ingredients: ['鶏ささみ', '玉ねぎ', 'にんじん', 'ピーマン', 'オレンジ'], kcalPerServing: 127, sourceUrl: 'https://cookpad.com/jp/recipes/24602638' },
  { name: 'ツナとミックス野菜のピラフ', ingredients: ['米', 'ミックスベジタブル', 'ツナ'], kcalPerServing: 323, sourceUrl: 'https://cookpad.com/jp/recipes/23912293' },
  { name: 'まぐろとろろ丼', ingredients: ['ご飯', 'まぐろ', '大葉', 'みょうが', '長芋', '卵', 'ねぎ'], kcalPerServing: 733, sourceUrl: 'https://cookpad.com/jp/recipes/24008957' },
  { name: 'しらすとほうれん草のバター炒め', ingredients: ['ほうれん草', 'しめじ', 'しらす'], kcalPerServing: 68, sourceUrl: 'https://cookpad.com/jp/recipes/24057771' },
  { name: '春菊とツナのサラダ', ingredients: ['春菊', 'にんじん', '玉ねぎ', 'コーン', 'ツナ'], kcalPerServing: 79, sourceUrl: 'https://cookpad.com/jp/recipes/24319429' },
  { name: 'ごぼうと小松菜の中華和え', ingredients: ['ごぼう', 'にんじん', '小松菜'], kcalPerServing: 40, sourceUrl: 'https://cookpad.com/jp/recipes/24323853' },
  { name: '納豆の油揚げはさみ焼き', ingredients: ['油揚げ', '納豆', 'ねぎ', '長芋'], kcalPerServing: 156, sourceUrl: 'https://cookpad.com/jp/recipes/24357551' },
  { name: '生姜とニラのうどん', ingredients: ['うどん', 'ニラ', 'しょうが'], kcalPerServing: 299, sourceUrl: 'https://cookpad.com/jp/recipes/24456647' },
  { name: '鶏もも肉と春キャベツの和風炒め', ingredients: ['鶏もも肉', 'キャベツ'], kcalPerServing: 254, sourceUrl: 'https://cookpad.com/jp/recipes/24537919' },
  { name: 'ブロッコリーのシーフード炒め', ingredients: ['ブロッコリー', 'シーフードミックス'], kcalPerServing: 129, sourceUrl: 'https://cookpad.com/jp/recipes/24569548' },
  { name: 'もやしとパプリカのツナ和え', ingredients: ['もやし', 'ツナ', 'パプリカ'], kcalPerServing: 107, sourceUrl: 'https://cookpad.com/jp/recipes/24569589' },
  { name: '大根とわかめのキムチ和え', ingredients: ['大根', 'わかめ'], kcalPerServing: 61, sourceUrl: 'https://cookpad.com/jp/recipes/24569712' },
  { name: '豚肉の野菜きのこ巻き', ingredients: ['豚肉', 'にんじん', 'いんげん', 'エリンギ'], kcalPerServing: 405, sourceUrl: 'https://cookpad.com/jp/recipes/24617696' },
  { name: 'しいたけのチーズ焼き', ingredients: ['しいたけ', 'チーズ', 'ねぎ'], kcalPerServing: 99, sourceUrl: 'https://cookpad.com/jp/recipes/24772950' },
  { name: '枝豆と梅の炊き込みご飯', ingredients: ['米', '梅干し', '枝豆', 'しらす'], kcalPerServing: 301, sourceUrl: 'https://cookpad.com/jp/recipes/25618722' },
  { name: 'あさりとしいたけの佃煮', ingredients: ['あさり', 'しいたけ', 'しょうが'], kcalPerServing: 69, sourceUrl: 'https://cookpad.com/jp/recipes/25830388' }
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
      if (recipe.sourceUrl) {
        const source = document.createElement('a');
        source.href = recipe.sourceUrl;
        source.textContent = `1人分 ${recipe.kcalPerServing} kcal（クックパッド）`;
        card.querySelector('.recipe-card').append(source);
      }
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
