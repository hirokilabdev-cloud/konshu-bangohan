"use client";

import { useEffect, useState } from "react";
import { Menu, menuPool, type Ingredient } from "../data/menus";
import { sideDishPool, type SideDish } from "../data/sideDishes";

type AdoptedMenu = Menu & {
  sideDishes: SideDish[];
};

const YOSHIKEI_URL = "https://px.a8.net/svt/ejp?a8mat=4B5WGB+EJXKZE+1QM6+HZAGY";
const WATAMI_URL = "https://px.a8.net/svt/ejp?a8mat=4B5WGC+169WL6+3YYE+15RK35";

const days = ["月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日", "日曜日"];

const categoryOrder = ["肉・魚", "野菜", "卵・豆腐・乳製品", "調味料", "その他"];

const ingredientAliases: Record<string, string> = {
  たまご: "卵",
  タマゴ: "卵",
  玉子: "卵",

  たまねぎ: "玉ねぎ",
  玉葱: "玉ねぎ",

  ねぎ: "長ねぎ",
  ネギ: "長ねぎ",
  長ネギ: "長ねぎ",

  じゃが芋: "じゃがいも",
  ジャガイモ: "じゃがいも",

  人参: "にんじん",
  ニンジン: "にんじん",

  キャベツ: "キャベツ",
  きゃべつ: "キャベツ",

  豚: "豚肉",
  豚こま: "豚肉",
  豚バラ: "豚肉",
  ぶたにく: "豚肉",
  ぶた: "豚肉",

  鶏肉: "鶏もも肉",
  とりにく: "鶏もも肉",
  とり: "鶏もも肉",
  とり肉: "鶏もも肉",
  鳥肉: "鶏もも肉",

  豆腐: "豆腐",
  とうふ: "豆腐",
};

const normalizeIngredientName = (name: string) => {
  const trimmedName = name.trim();

  return ingredientAliases[trimmedName] ?? trimmedName;
};

export default function Home() {
  const [showResult, setShowResult] = useState(false);

  const [adultCount, setAdultCount] = useState(2);
  const [childCount, setChildCount] = useState(0);

  const [selectedDays, setSelectedDays] = useState<string[]>(days);
  const [includedDays, setIncludedDays] = useState<string[]>(days);
  const [checkedIngredients, setCheckedIngredients] = useState<string[]>([]);
  const [openCategories, setOpenCategories] = useState<string[]>(categoryOrder);

  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const [lockedDays, setLockedDays] = useState<string[]>([]);

  const [favoriteMenus, setFavoriteMenus] = useState<string[]>([]);
  const [favoriteMode, setFavoriteMode] = useState<
    "normal" | "prefer" | "only"
  >("normal");

  const [showFavorites, setShowFavorites] = useState(false);
  const [pendingRemoveFavorites, setPendingRemoveFavorites] = useState<string[]>([]);

  const [includeSideDishes, setIncludeSideDishes] = useState(true);

  const [settingsLoaded, setSettingsLoaded] = useState(false);

  const [avoidLastMenus, setAvoidLastMenus] = useState(true);
  const [lastGeneratedMenus, setLastGeneratedMenus] = useState<string[]>([]);

  const [preferStockMenus, setPreferStockMenus] = useState(true);

  const [generatedMenus, setGeneratedMenus] = useState<
    {
      day: string;
      menu: string;
      ingredients: Ingredient[];
      sideDishes: SideDish[];
    }[]
  >([]);

  const [menuHistory, setMenuHistory] = useState<
    {
      createdAt: string;
      menus: string[];
    }[]
  >([]);

  const [showHistory, setShowHistory] = useState(false);

  const [stockInput, setStockInput] = useState("");
  const [stockIngredients, setStockIngredients] = useState<string[]>([]);

  const servingCount = adultCount + childCount * 0.5;

  const [mealCount, setMealCount] = useState(4);
  const [candidateCount, setCandidateCount] = useState(7);

  const [candidateMenus, setCandidateMenus] = useState<Menu[]>([]);
  const [adoptedMenus, setAdoptedMenus] =
    useState<AdoptedMenu[]>([]);

  const [hasGeneratedCandidates, setHasGeneratedCandidates] =
    useState(false);

  useEffect(() => {
    const savedFavorites = localStorage.getItem("favoriteMenus");

    if (savedFavorites) {
      setFavoriteMenus(JSON.parse(savedFavorites));
    }
  }, []);

  /**
   * 初回読み込み時にローカルストレージから設定を復元
   */
  useEffect(() => {
    const saved = localStorage.getItem("konshu-settings");
    const savedAvoidLastMenus = localStorage.getItem("avoidLastMenus");
    const savedLastGeneratedMenus = localStorage.getItem("lastGeneratedMenus");

    const savedHistory =
      localStorage.getItem("menuHistory");

    const savedStockIngredients = localStorage.getItem("stockIngredients");



    if (savedStockIngredients) {
      setStockIngredients(JSON.parse(savedStockIngredients));
    }

    if (savedHistory) {
      setMenuHistory(JSON.parse(savedHistory));
    }

    if (savedAvoidLastMenus !== null) {
      setAvoidLastMenus(JSON.parse(savedAvoidLastMenus));
    }

    if (savedLastGeneratedMenus) {
      setLastGeneratedMenus(JSON.parse(savedLastGeneratedMenus));
    }

    if (saved) {
      const settings = JSON.parse(saved);

      setAdultCount(settings.adultCount ?? 2);
      setChildCount(settings.childCount ?? 0);

      setSelectedDays(settings.selectedDays ?? days);
      setSelectedTags(settings.selectedTags ?? []);

      setIncludeSideDishes(
        settings.includeSideDishes ?? true
      );

      setFavoriteMode(settings.favoriteMode ?? "normal");
      setPreferStockMenus(settings.preferStockMenus ?? true);

      setMealCount(settings.mealCount ?? 4);
      setCandidateCount(settings.candidateCount ?? 7);
    }

    setSettingsLoaded(true);
  }, []);

  /**
   * 設定変更をローカルストレージに保存
   */
  useEffect(() => {


    if (!settingsLoaded) return;

    localStorage.setItem(
      "konshu-settings",
      JSON.stringify({
        adultCount,
        childCount,
        selectedDays,
        selectedTags,
        includeSideDishes,
        favoriteMode,
        preferStockMenus,
        mealCount,
        candidateCount,
      })
    );
    localStorage.setItem(
      "avoidLastMenus",
      JSON.stringify(avoidLastMenus)
    );
  }, [
    settingsLoaded,
    adultCount,
    childCount,
    selectedDays,
    selectedTags,
    includeSideDishes,
    favoriteMode,
    avoidLastMenus,
    preferStockMenus,
    mealCount,
    candidateCount,
  ]);

  /**
   * 候補メニューを生成する
   */
  const generateCandidateMenus = () => {
    // 採用済みメニューは抽選対象から除外
    const adoptedMenuNames = new Set(
      adoptedMenus.map((menu) => menu.name)
    );

    // 好みタグで絞り込む（該当がなければ全メニューを対象にする）
    const tagMatchedMenus = menuPool.filter((menu) =>
      selectedTags.every((tag) => menu.tags.includes(tag))
    );

    const baseMenus =
      tagMatchedMenus.length > 0 ? tagMatchedMenus : menuPool;

    const availableMenus = baseMenus.filter(
      (menu) => !adoptedMenuNames.has(menu.name)
    );

    // 設定に応じた重み付け（お気に入り多め・冷蔵庫の在庫優先）
    const weightOf = (menu: Menu) => {
      let weight = 1;

      if (
        favoriteMode === "prefer" &&
        favoriteMenus.includes(menu.name)
      ) {
        weight += 2;
      }

      if (preferStockMenus) {
        const stockScore = getStockMatchScore(menu);

        if (stockScore > 0) {
          weight += 1 + stockScore;
        }
      }

      return weight;
    };

    // 重み付きシャッフル（重みが大きいものほど先に来やすい）
    const weightedShuffle = (menus: Menu[]) =>
      menus
        .map((menu) => ({
          menu,
          key: Math.pow(Math.random(), 1 / weightOf(menu)),
        }))
        .sort((a, b) => b.key - a.key)
        .map((item) => item.menu);

    // 前回の献立は後回しにする（候補が足りない場合は補充に使う）
    const avoidNames = avoidLastMenus ? lastGeneratedMenus : [];

    const primaryMenus = availableMenus.filter(
      (menu) => !avoidNames.includes(menu.name)
    );
    const avoidedMenus = availableMenus.filter((menu) =>
      avoidNames.includes(menu.name)
    );

    let orderedMenus: Menu[];

    if (favoriteMode === "only") {
      // お気に入りだけ：お気に入りを先に、足りない分は通常メニューで補完
      const favoritePrimary = primaryMenus.filter((menu) =>
        favoriteMenus.includes(menu.name)
      );

      if (favoritePrimary.length > 0) {
        const otherPrimary = primaryMenus.filter(
          (menu) => !favoriteMenus.includes(menu.name)
        );

        orderedMenus = [
          ...weightedShuffle(favoritePrimary),
          ...weightedShuffle(otherPrimary),
          ...weightedShuffle(avoidedMenus),
        ];
      } else {
        orderedMenus = [
          ...weightedShuffle(primaryMenus),
          ...weightedShuffle(avoidedMenus),
        ];
      }
    } else {
      orderedMenus = [
        ...weightedShuffle(primaryMenus),
        ...weightedShuffle(avoidedMenus),
      ];
    }

    // 指定された候補数だけ取得
    const newCandidates = orderedMenus.slice(0, candidateCount);

    setCandidateMenus(newCandidates);
    setHasGeneratedCandidates(true);

    if (typeof window !== "undefined") {
      window.gtag?.("event", "generate_candidates", {
        candidate_count: newCandidates.length,
        tag_count: selectedTags.length,
        stock_count: stockIngredients.length,
      });
    }
  };

  /**
   * メニューを採用する
   * @param menu 
   */
  const adoptMenu = (menu: Menu) => {
    if (adoptedMenus.length >= mealCount) {
      return;
    }

    if (
      adoptedMenus.some(
        (adoptedMenu) => adoptedMenu.name === menu.name
      )
    ) {
      return;
    }

    const newAdoptedMenu: AdoptedMenu = {
      ...menu,
      sideDishes: includeSideDishes
        ? pickSideDishes(menu.sideDishNeeds)
        : [],
    };

    setAdoptedMenus((prev) => [
      ...prev,
      newAdoptedMenu,
    ]);

    setCandidateMenus((prev) =>
      prev.filter(
        (candidateMenu) => candidateMenu.name !== menu.name
      )
    );

    if (typeof window !== "undefined") {
      window.gtag?.("event", "adopt_menu", {
        adopted_count: adoptedMenus.length + 1,
      });
    }
  };
  /**
   * メニューの採用をキャンセルする
   * @param menu 
   */
  const cancelAdoption = (menu: Menu) => {
    setAdoptedMenus((prev) =>
      prev.filter(
        (adoptedMenu) => adoptedMenu.name !== menu.name
      )
    );
  };
  /**
   * お気に入り切替関数
   * @param menuName 
   */
  const toggleFavoriteMenu = (menuName: string) => {
    setFavoriteMenus((prev) => {
      const nextFavorites = prev.includes(menuName)
        ? prev.filter((item) => item !== menuName)
        : [...prev, menuName];

      localStorage.setItem("favoriteMenus", JSON.stringify(nextFavorites));

      return nextFavorites;
    });
  };

  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day)
        ? prev.filter((selectedDay) => selectedDay !== day)
        : [...prev, day]
    );

    setIncludedDays((prev) =>
      prev.includes(day)
        ? prev.filter((includedDay) => includedDay !== day)
        : [...prev, day]
    );
  };

  const toggleIncludedDay = (day: string) => {
    setIncludedDays((prev) =>
      prev.includes(day)
        ? prev.filter((includedDay) => includedDay !== day)
        : [...prev, day]
    );
  };

  const toggleIngredient = (ingredientName: string) => {
    setCheckedIngredients((prev) =>
      prev.includes(ingredientName)
        ? prev.filter((item) => item !== ingredientName)
        : [...prev, ingredientName]
    );
  };

  const toggleCategory = (category: string) => {
    setOpenCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
  };

  const toggleLockedDay = (day: string) => {
    setLockedDays((prev) =>
      prev.includes(day)
        ? prev.filter((item) => item !== day)
        : [...prev, day]
    );
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag)
        ? prev.filter((item) => item !== tag)
        : [...prev, tag]
    );
  };

  const pickSideDishes = (needs: string[]) => {
    const matchedSideDishes = sideDishPool.filter((sideDish) =>
      sideDish.tags.some((tag) => needs.includes(tag))
    );

    const candidates =
      matchedSideDishes.length > 0 ? matchedSideDishes : sideDishPool;

    return [...candidates].sort(() => Math.random() - 0.5).slice(0, 2);
  };

  const getStockMatchScore = (menu: (typeof menuPool)[number]) => {
    return menu.ingredients.filter((ingredient) =>
      stockIngredients
        .map((stock) => normalizeIngredientName(stock))
        .includes(normalizeIngredientName(ingredient.name))
    ).length;
  };

  const pickRandomMenu = (excludeMenuNames: string[] = []) => {
    const matchedMenus = menuPool.filter((menu) =>
      selectedTags.every((tag) => menu.tags.includes(tag))
    );

    const baseCandidates = matchedMenus.length > 0 ? matchedMenus : menuPool;

    const avoidMenus = avoidLastMenus ? lastGeneratedMenus : [];

    const normalCandidates = baseCandidates.filter(
      (menu) =>
        !excludeMenuNames.includes(menu.name) &&
        !avoidMenus.includes(menu.name)
    );

    const fallbackNormalCandidates = baseCandidates.filter(
      (menu) => !excludeMenuNames.includes(menu.name)
    );

    const usableNormalCandidates =
      normalCandidates.length > 0 ? normalCandidates : fallbackNormalCandidates;

    const favoriteCandidates = usableNormalCandidates.filter((menu) =>
      favoriteMenus.includes(menu.name)
    );

    if (favoriteMode === "only" && favoriteCandidates.length > 0) {
      return favoriteCandidates[
        Math.floor(Math.random() * favoriteCandidates.length)
      ];
    }

    if (
      favoriteMode === "prefer" &&
      favoriteCandidates.length > 0 &&
      Math.random() < 0.7
    ) {
      return favoriteCandidates[
        Math.floor(Math.random() * favoriteCandidates.length)
      ];
    }

    const candidates =
      favoriteMode === "only" && favoriteCandidates.length > 0
        ? favoriteCandidates
        : favoriteMode === "prefer" &&
          favoriteCandidates.length > 0 &&
          Math.random() < 0.7
          ? favoriteCandidates
          : usableNormalCandidates;

    const finalCandidates =
      candidates.length > 0 ? candidates : usableNormalCandidates;

    const stockMatchedCandidates = finalCandidates.filter(
      (menu) => getStockMatchScore(menu) > 0
    );

    const shouldUseStockMatched =
      preferStockMenus &&
      stockMatchedCandidates.length > 0 &&
      Math.random() < 0.7;

    const pickedCandidates = shouldUseStockMatched
      ? stockMatchedCandidates
      : finalCandidates;

    return pickedCandidates[
      Math.floor(Math.random() * pickedCandidates.length)
    ];
  };

  const generateMenus = () => {
    const targetDays = days.filter((day) => selectedDays.includes(day));
    const usedMenuNames: string[] = [];

    const menus = targetDays.map((day) => {
      const selectedMenu = pickRandomMenu(usedMenuNames);
      usedMenuNames.push(selectedMenu.name);

      return {
        day,
        menu: selectedMenu.name,
        ingredients: selectedMenu.ingredients,
        sideDishes: includeSideDishes
          ? pickSideDishes(selectedMenu.sideDishNeeds)
          : [],
      };
    });

    const generatedMenuNames = menus.map((item) => item.menu);

    // 献立履歴に追加
    setGeneratedMenus(menus);
    setIncludedDays(targetDays);
    setCheckedIngredients([]);
    setLockedDays([]);
    setShowResult(true);
  };

  /**
   * 現在の献立を履歴に保存する 
   * @returns 
   */
  const saveCurrentMenusToHistory = () => {
    const menuNames =
      adoptedMenus.length > 0
        ? adoptedMenus.map((menu) => menu.name)
        : generatedMenus.map((item) => item.menu);

    if (menuNames.length === 0) {
      return;
    }

    const newHistory = [
      {
        createdAt: new Date().toISOString(),
        menus: menuNames,
      },
      ...menuHistory,
    ].slice(0, 10);

    setMenuHistory(newHistory);

    localStorage.setItem(
      "menuHistory",
      JSON.stringify(newHistory)
    );

    setLastGeneratedMenus(menuNames);

    localStorage.setItem(
      "lastGeneratedMenus",
      JSON.stringify(menuNames)
    );

    alert("今週の献立として保存しました！");
  };

  /**
   * 未確定だけ再抽選関数
   */
  const regenerateUnlockedMenus = () => {
    const usedMenuNames = generatedMenus
      .filter((item) => lockedDays.includes(item.day))
      .map((item) => item.menu);

    const menus = generatedMenus.map((item) => {
      if (lockedDays.includes(item.day)) {
        return item;
      }

      const selectedMenu = pickRandomMenu(usedMenuNames);
      usedMenuNames.push(selectedMenu.name);

      return {
        day: item.day,
        menu: selectedMenu.name,
        ingredients: selectedMenu.ingredients,
        sideDishes: includeSideDishes
          ? pickSideDishes(selectedMenu.sideDishNeeds)
          : [],
      };
    });

    setGeneratedMenus(menus);
    setCheckedIngredients([]);
  };

  const selectedMenus = generatedMenus;

  /**   * 買い物リストの材料をまとめる
     */
  const shoppingListIngredients: Ingredient[] =
    adoptedMenus.length > 0
      ? adoptedMenus.flatMap((menu) => [
        ...menu.ingredients,
        ...menu.sideDishes.flatMap(
          (sideDish) => sideDish.ingredients ?? []
        ),
      ])
      : selectedMenus
        .filter((item) => includedDays.includes(item.day))
        .flatMap((item) => [
          ...item.ingredients,
          ...item.sideDishes.flatMap(
            (sideDish) => sideDish.ingredients ?? []
          ),
        ]);
  /**
   * 買い物リストを作成する 
   */
  const shoppingList = shoppingListIngredients.reduce<Ingredient[]>(
    (list, ingredient) => {
      const calculatedAmount = ingredient.amount * servingCount;

      const existingIngredient = list.find(
        (item) => item.name === ingredient.name && item.unit === ingredient.unit
      );

      if (existingIngredient) {
        existingIngredient.amount += calculatedAmount;
      } else {
        list.push({
          ...ingredient,
          amount: calculatedAmount,
        });
      }

      return list;
    }, []);

  /**   * 買い物リストをカテゴリごとにまとめる
   */
  const groupedShoppingList = categoryOrder
    .map((category) => ({
      category,
      ingredients: shoppingList.filter(
        (ingredient) => ingredient.category === category
      ),
    }))
    .filter((group) => group.ingredients.length > 0);

  const formatAmount = (amount: number, unit: string) => {
    const roundedAmount = Math.round(amount * 10) / 10;

    if (roundedAmount === 0.25) return `1/4${unit}`;
    if (roundedAmount === 0.5) return `1/2${unit}`;
    if (roundedAmount === 0.75) return `3/4${unit}`;

    return `${roundedAmount}${unit}`;
  };

  /**   * 買い物リストをテキスト化する
   */
  const makeShoppingListText = () => {
    return groupedShoppingList
      .map((group) => {
        const items = group.ingredients
          .filter(
            (ingredient) =>
              !isIngredientChecked(ingredient)
          )
          .map(
            (ingredient) =>
              `・${ingredient.name} ${formatAmount(
                ingredient.amount,
                ingredient.unit
              )}`
          )
          .join("\n");

        if (!items) {
          return "";
        }

        return `【${group.category}】\n${items}`;
      })
      .filter(Boolean)
      .join("\n\n");
  };

  /**   * 材料がチェック済みか在庫にあるかを判定する
   * @param ingredient 
   * @returns 
   */
  const isIngredientChecked = (ingredient: Ingredient) => {
    const isInStock = stockIngredients
      .map((item) => normalizeIngredientName(item))
      .includes(normalizeIngredientName(ingredient.name));

    return (
      checkedIngredients.includes(ingredient.name) ||
      isInStock
    );
  };

  const copyShoppingList = async () => {
    await navigator.clipboard.writeText(makeShoppingListText());
    alert("買い物リストをコピーしました！");
  };

  const shareToLine = () => {
    const url = `https://line.me/R/msg/text/?${encodeURIComponent(
      makeShoppingListText()
    )}`;
    window.open(url, "_blank");
  };

  const togglePendingFavorite = (menuName: string) => {
    setPendingRemoveFavorites((prev) =>
      prev.includes(menuName)
        ? prev.filter((item) => item !== menuName)
        : [...prev, menuName]
    );
  };

  const saveFavoriteChanges = () => {
    const updatedFavorites = favoriteMenus.filter(
      (menuName) =>
        !pendingRemoveFavorites.includes(menuName)
    );

    setFavoriteMenus(updatedFavorites);

    localStorage.setItem(
      "favoriteMenus",
      JSON.stringify(updatedFavorites)
    );

    setPendingRemoveFavorites([]);
  };

  const deleteHistory = (index: number) => {
    const ok = confirm("この献立履歴を削除しますか？");

    if (!ok) return;

    const updatedHistory = menuHistory.filter((_, historyIndex) => historyIndex !== index);

    setMenuHistory(updatedHistory);

    localStorage.setItem(
      "menuHistory",
      JSON.stringify(updatedHistory)
    );
  };

  /**
   * 在庫材料を追加する 
   * @returns 
   */
  const addStockIngredients = () => {
    const ingredients = stockInput
      .split(/[\s,、]+/)
      .map((item) => normalizeIngredientName(item))
      .filter((item) => item.length > 0);

    if (ingredients.length === 0) {
      return;
    }

    const updatedStocks = Array.from(
      new Set([...stockIngredients, ...ingredients])
    );

    setStockIngredients(updatedStocks);

    localStorage.setItem(
      "stockIngredients",
      JSON.stringify(updatedStocks)
    );

    setStockInput("");
  };

  /**
   * 在庫材料を削除する
   * @param ingredientName 
   */
  const removeStockIngredient = (ingredientName: string) => {
    const updatedStocks = stockIngredients.filter(
      (item) => item !== ingredientName
    );

    setStockIngredients(updatedStocks);

    localStorage.setItem(
      "stockIngredients",
      JSON.stringify(updatedStocks)
    );
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6 text-gray-900">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow p-6">
        <h1 className="text-3xl font-bold mb-2">
          🍳 今週の晩ご飯どうする？
        </h1>

        <p className="text-gray-600 mb-6">
          共働き子育て家庭の「月曜日から何作ろう…」を5分で終わらせる
        </p>
        <div className="space-y-5">
          <section className="rounded-xl border border-orange-200 bg-orange-50/60 p-4">
            <h2 className="mb-4 text-lg font-bold text-orange-800">
              👨‍👩‍👧 人数
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* 大人 */}
              <div className="rounded-lg border border-orange-100 p-3">
                <p className="mb-2 font-medium">大人</p>

                <div className="flex items-center justify-between overflow-hidden rounded-lg border bg-white">
                  <button
                    type="button"
                    onClick={() =>
                      setAdultCount((prev) => Math.max(0, prev - 1))
                    }
                    disabled={adultCount <= 0}
                    className="flex h-12 w-12 items-center justify-center text-2xl hover:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-300"
                    aria-label="大人の人数を1人減らす"
                  >
                    −
                  </button>

                  <span className="min-w-14 border-x px-4 text-center text-lg font-semibold">
                    {adultCount}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setAdultCount((prev) => Math.min(10, prev + 1))
                    }
                    disabled={adultCount >= 10}
                    className="flex h-12 w-12 items-center justify-center text-2xl hover:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-300"
                    aria-label="大人の人数を1人増やす"
                  >
                    ＋
                  </button>
                </div>
              </div>

              {/* 子ども */}
              <div className="rounded-lg border border-orange-100 p-3">
                <p className="mb-2 font-medium">子ども</p>

                <div className="flex items-center justify-between overflow-hidden rounded-lg border bg-white">
                  <button
                    type="button"
                    onClick={() =>
                      setChildCount((prev) => Math.max(0, prev - 1))
                    }
                    disabled={childCount <= 0}
                    className="flex h-12 w-12 items-center justify-center text-2xl hover:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-300"
                    aria-label="子どもの人数を1人減らす"
                  >
                    −
                  </button>

                  <span className="min-w-14 border-x px-4 text-center text-lg font-semibold">
                    {childCount}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setChildCount((prev) => Math.min(10, prev + 1))
                    }
                    disabled={childCount >= 10}
                    className="flex h-12 w-12 items-center justify-center text-2xl hover:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-300"
                    aria-label="子どもの人数を1人増やす"
                  >
                    ＋
                  </button>
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-600 mt-2">
              子どもは0.5人前として計算します。現在：{servingCount}人前
            </p>
          </section>

          <section className="rounded-xl border border-orange-200 bg-orange-50/60 p-4">
            <h2 className="mb-4 text-lg font-bold text-orange-800">
              🍳 献立数
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* 作りたい食数 */}
              <div className="rounded-lg border border-orange-100 bg-orange-50/40 p-3">
                <p className="mb-2 font-medium">作りたい食数</p>

                <div className="flex items-center justify-between overflow-hidden rounded-lg border bg-white">
                  <button
                    type="button"
                    onClick={() =>
                      setMealCount((prev) => Math.max(1, prev - 1))
                    }
                    disabled={mealCount <= 1}
                    className="flex h-12 w-12 items-center justify-center text-2xl hover:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-300"
                    aria-label="作りたい食数を1減らす"
                  >
                    −
                  </button>

                  <span className="min-w-14 border-x px-4 text-center text-lg font-semibold">
                    {mealCount}
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      const nextMealCount = Math.min(14, mealCount + 1);

                      setMealCount(nextMealCount);

                      if (candidateCount < nextMealCount) {
                        setCandidateCount(nextMealCount);
                      }
                    }}
                    disabled={mealCount >= 14}
                    className="flex h-12 w-12 items-center justify-center text-2xl hover:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-300"
                    aria-label="作りたい食数を1増やす"
                  >
                    ＋
                  </button>
                </div>
              </div>

              {/* 候補表示数 */}
              <div className="rounded-lg border border-orange-100 bg-orange-50/40 p-3">
                <p className="mb-1 font-medium">候補表示数</p>

                <div className="flex items-center justify-between overflow-hidden rounded-lg border bg-white">
                  <button
                    type="button"
                    onClick={() =>
                      setCandidateCount((prev) =>
                        Math.max(mealCount, prev - 1)
                      )
                    }
                    disabled={candidateCount <= mealCount}
                    className="flex h-12 w-12 items-center justify-center text-2xl hover:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-300"
                    aria-label="候補表示数を1減らす"
                  >
                    −
                  </button>

                  <span className="min-w-14 border-x px-4 text-center text-lg font-semibold">
                    {candidateCount}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setCandidateCount((prev) => Math.min(20, prev + 1))
                    }
                    disabled={candidateCount >= 20}
                    className="flex h-12 w-12 items-center justify-center text-2xl hover:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-300"
                    aria-label="候補表示数を1増やす"
                  >
                    ＋
                  </button>
                </div>
              </div>
            </div>

            <p className="mt-2 text-sm text-gray-500">
              候補表示数は、食数より3〜7件多めがおすすめです。多すぎると選ぶのが大変になります。
            </p>
          </section>

          <section className="rounded-xl border border-orange-200 bg-orange-50/60 p-4">
            <h2 className="mb-4 text-lg font-bold text-orange-800">
              ⭐ 献立の好み
            </h2>

            <h3 className="mb-3 font-semibold">
              重視項目
            </h3>

            <div className="grid grid-cols-2 gap-2">
              {["節約", "時短", "がっつり", "ダイエット", "子ども向け"].map(
                (item) => (
                  <label key={item} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedTags.includes(item)}
                      onChange={() => toggleTag(item)}
                    />
                    <span>{item}</span>
                  </label>
                )
              )}
            </div>

            <label className="mt-4 flex items-center gap-2">
              <input
                type="checkbox"
                checked={includeSideDishes}
                onChange={(e) => {
                  const checked = e.target.checked;
                  setIncludeSideDishes(checked);

                  setGeneratedMenus((prev) =>
                    prev.map((item) => {
                      if (checked) {
                        const menu = menuPool.find((menu) => menu.name === item.menu);

                        return {
                          ...item,
                          sideDishes: menu ? pickSideDishes(menu.sideDishNeeds) : [],
                        };
                      }

                      return {
                        ...item,
                        sideDishes: [],
                      };
                    })
                  );

                  setCheckedIngredients([]);
                }}
              />
              副菜を提案する
            </label>


            <label className="mt-4 flex items-center gap-2">
              <input
                type="checkbox"
                checked={avoidLastMenus}
                onChange={(e) => setAvoidLastMenus(e.target.checked)}
              />
              前回の献立をなるべく避ける
            </label>

            <label className="mt-4 flex items-center gap-2">
              <div className="mt-4">
                <p className="mb-2 font-semibold">お気に入り献立の優先度</p>

                <div className="flex flex-wrap gap-3 text-sm">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="favoriteMode"
                      checked={favoriteMode === "normal"}
                      onChange={() => setFavoriteMode("normal")}
                    />
                    通常
                  </label>

                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="favoriteMode"
                      checked={favoriteMode === "prefer"}
                      onChange={() => setFavoriteMode("prefer")}
                    />
                    お気に入り多め
                  </label>

                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="favoriteMode"
                      checked={favoriteMode === "only"}
                      onChange={() => setFavoriteMode("only")}
                    />
                    お気に入りだけ
                  </label>
                </div>

                <p className="mt-1 text-xs text-gray-500">
                  「お気に入りだけ」は、足りない場合のみ通常メニューで補完します。
                </p>
              </div>
            </label>
          </section>


          <section className="rounded-xl border border-orange-200 bg-orange-50/60 p-4">
            <h2 className="mb-4 text-lg font-bold text-orange-800">
              📚 これまでの献立
            </h2>

            <p className="mb-4 text-sm text-gray-600">
              お気に入りや、以前保存した献立を確認できます。
            </p>
            <div className="mt-4">
              <button
                type="button"
                onClick={() => setShowFavorites((prev) => !prev)}
                className="rounded bg-yellow-100 px-3 py-2 font-semibold"
              >
                ★ お気に入り献立 {favoriteMenus.length}件
                {showFavorites ? "（閉じる）" : "（表示）"}
              </button>
            </div>
            {showFavorites && (
              <div className="mt-3 rounded border p-3">
                <h3 className="mb-1 font-bold">お気に入り献立</h3>
                <p className="mb-2 text-sm text-gray-500">
                  お気に入りにした献立は、優先抽選で出やすくなります。
                </p>

                {favoriteMenus.length === 0 ? (
                  <p className="text-sm text-gray-500">
                    お気に入りはまだありません
                  </p>
                ) : (
                  <div className="space-y-2">
                    {favoriteMenus.map((menuName) => (
                      <div
                        key={menuName}
                        className={`flex items-center justify-between rounded p-2 ${pendingRemoveFavorites.includes(menuName)
                          ? "bg-gray-100 text-gray-400 line-through"
                          : ""
                          }`}
                      >
                        <button
                          type="button"
                          onClick={() => togglePendingFavorite(menuName)}
                          className="flex w-full items-center justify-between gap-3 rounded p-2 text-left hover:bg-yellow-50 active:bg-yellow-100"
                          aria-label={
                            pendingRemoveFavorites.includes(menuName)
                              ? `${menuName}をお気に入りに戻す`
                              : `${menuName}をお気に入りから削除する`
                          }
                        >
                          <span className="min-w-0 break-words">
                            {menuName}
                          </span>

                          <span className="shrink-0 text-2xl text-yellow-500">
                            {pendingRemoveFavorites.includes(menuName)
                              ? "☆"
                              : "★"}
                          </span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={saveFavoriteChanges}
                    disabled={pendingRemoveFavorites.length === 0}
                    className={`rounded px-3 py-2 text-white ${pendingRemoveFavorites.length === 0
                      ? "bg-gray-300 cursor-not-allowed"
                      : "bg-red-500 hover:bg-red-600"
                      }`}
                  >
                    変更を保存
                  </button>

                  <button
                    type="button"
                    onClick={() => setPendingRemoveFavorites([])}
                    className="rounded bg-gray-300 px-3 py-2"
                  >
                    元に戻す
                  </button>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() =>
                setShowHistory((prev) => !prev)
              }
              className="rounded bg-green-100 px-3 py-2 font-semibold"
            >
              📚 献立履歴 {menuHistory.length}件
              {showHistory ? "（閉じる）" : "（表示）"}
            </button>

            {showHistory && (
              <div className="mt-3 rounded border p-3">
                <h3 className="mb-2 font-bold">
                  献立履歴
                </h3>

                {menuHistory.map((history, index) => (
                  <div
                    key={index}
                    className="mb-4 border-b pb-2"
                  >
                    <p className="font-semibold">
                      {new Date(
                        history.createdAt
                      ).toLocaleDateString("ja-JP")}
                    </p>

                    {history.menus.map((menu) => (
                      <p key={menu}>・{menu}</p>
                    ))}
                    <button
                      type="button"
                      onClick={() => deleteHistory(index)}
                      className="mt-2 rounded bg-gray-200 px-3 py-1 text-sm hover:bg-gray-300"
                    >
                      この履歴を削除
                    </button>
                  </div>

                ))}
              </div>
            )}
          </section>
        </div>

        <div className="mt-6 rounded border p-3">
          <label className="mt-3 flex items-center gap-2">
            <input
              type="checkbox"
              checked={preferStockMenus}
              onChange={(e) => setPreferStockMenus(e.target.checked)}
            />
            冷蔵庫にある食材を使う献立を優先する
          </label>
          <h3 className="mb-2 font-bold">冷蔵庫にある食材</h3>

          <p className="mb-2 text-sm text-gray-500">
            半角/全角スペース、カンマ区切りでまとめて追加できます。
          </p>

          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={stockInput}
              onChange={(e) => setStockInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  addStockIngredients();
                }
              }}
              placeholder="例：卵 玉ねぎ 豆腐"
              className="w-full rounded border p-2 sm:flex-1"
            />

            <button
              type="button"
              onClick={addStockIngredients}
              className="w-full rounded bg-gray-800 px-4 py-2 font-bold text-white hover:bg-gray-900 sm:w-auto"
            >
              追加
            </button>
          </div>

          {stockIngredients.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {stockIngredients.map((ingredient) => (
                <button
                  key={ingredient}
                  type="button"
                  onClick={() => removeStockIngredient(ingredient)}
                  className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-800 hover:bg-green-200"
                >
                  {ingredient} ×
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={generateCandidateMenus}
          className="mt-4 mb-2 w-full rounded-lg bg-orange-500 px-4 py-4 font-bold text-white hover:bg-orange-600"
        >
          献立候補を出す
        </button>
        {hasGeneratedCandidates && (
          <div className="mt-1 space-y-6">
            {/* 採用済みメニュー */}
            <section className="rounded-xl border bg-orange-50 p-4">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold">採用済みメニュー</h2>
                  <p className="text-sm text-gray-600">
                    今週作る献立をここに追加します
                  </p>
                </div>

                <span className="shrink-0 whitespace-nowrap rounded-full bg-white px-3 py-1 text-sm font-semibold text-orange-700">
                  {adoptedMenus.length}/{mealCount}食
                </span>
              </div>

              {adoptedMenus.length === 0 ? (
                <div className="rounded-lg border border-dashed border-orange-200 bg-white p-6 text-center text-sm text-gray-500">
                  おすすめ候補から気に入った献立を採用してください
                </div>
              ) : (
                <div className="space-y-3">
                  {adoptedMenus.map((menu, index) => (
                    <div
                      key={menu.name}
                      className="rounded-lg bg-white p-3"
                    >
                      <div className="flex items-start gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-700">
                          {index + 1}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => toggleFavoriteMenu(menu.name)}
                              className="flex min-w-0 flex-1 items-start justify-between gap-2 text-left"
                              aria-label={`${menu.name}のお気に入りを切り替える`}
                            >
                              <div className="min-w-0">
                                <p className="break-words font-medium">
                                  {menu.name}
                                </p>

                                {menu.sideDishes.length > 0 && (
                                  <p className="mt-1 break-words text-sm text-gray-500">
                                    副菜：
                                    {menu.sideDishes
                                      .map((sideDish) => sideDish.name)
                                      .join("・")}
                                  </p>
                                )}
                              </div>

                              <span className="shrink-0 text-2xl text-yellow-500">
                                {favoriteMenus.includes(menu.name) ? "★" : "☆"}
                              </span>
                            </button>
                          </div>

                          <div className="mt-3 flex justify-end">
                            <button
                              type="button"
                              onClick={() => cancelAdoption(menu)}
                              className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-100"
                            >
                              取り下げ
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {(adoptedMenus.length > 0 || generatedMenus.length > 0) && (
              <button
                type="button"
                onClick={saveCurrentMenusToHistory}
                className="mt-1 w-full rounded bg-green-600 p-3 font-bold text-white hover:bg-green-700"
              >
                今週の献立として保存する
              </button>
            )}

            {/* 候補メニュー */}
            <section className="rounded-xl border bg-white p-4 shadow-sm">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold">おすすめ候補</h2>
                  <p className="text-sm text-gray-500">
                    毎回 {candidateCount} 件の候補を表示します
                  </p>
                </div>

                <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-700">
                  {candidateMenus.length}/{candidateCount}件
                </span>
              </div>

              {candidateMenus.length === 0 ? (
                <div className="rounded-lg border border-dashed p-6 text-center text-sm text-gray-500">
                  ここに抽選した献立候補が表示されます
                </div>
              ) : (
                <div className="space-y-3">
                  {candidateMenus.map((menu) => (
                    <div
                      key={menu.name}
                      className="flex items-center justify-between gap-3 rounded-lg border p-3"
                    >
                      <button
                        type="button"
                        onClick={() => adoptMenu(menu)}
                        disabled={adoptedMenus.length >= mealCount}
                        className="min-w-0 flex-1 text-left disabled:cursor-not-allowed"
                      >
                        <span className="break-words font-medium">
                          {menu.name}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => adoptMenu(menu)}
                        disabled={adoptedMenus.length >= mealCount}
                        className="shrink-0 rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-gray-300"
                      >
                        採用
                      </button>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={generateCandidateMenus}
                    disabled={adoptedMenus.length >= mealCount}
                    className="w-full rounded-lg border border-orange-500 px-4 py-3 font-semibold text-orange-600 transition hover:bg-orange-50 disabled:cursor-not-allowed disabled:border-gray-300 disabled:text-gray-400"
                  >
                    {adoptedMenus.length >= mealCount
                      ? "予定していた献立が決まりました"
                      : `候補を${candidateCount}件再抽選`}
                  </button>
                </div>
              )}
            </section>
          </div>
        )}


        {adoptedMenus.length > 0 && (
          <section className="mt-8">
            <h2 className="mt-6 w-full text-2xl font-bold mb-4"
            >買い物リスト</h2>

            {groupedShoppingList.length === 0 ? (
              <p className="text-gray-600">
                買い物リストに含める献立がありません。
              </p>
            ) : (
              <div className="space-y-4">
                {groupedShoppingList.map((group) => {
                  const isOpen = openCategories.includes(group.category);

                  return (
                    <div key={group.category}>
                      <button
                        type="button"
                        onClick={() => toggleCategory(group.category)}
                        className="flex w-full items-center justify-between border-b pb-1 mb-2 font-bold"
                      >
                        <span>
                          {isOpen ? "▼" : "▶"} {group.category}
                        </span>
                        <span className="text-sm text-gray-500">
                          {group.ingredients.length}件
                        </span>
                      </button>

                      {isOpen && (
                        <ul className="space-y-2">
                          {group.ingredients.map((ingredient) => {
                            const isInStock = stockIngredients
                              .map((item) => normalizeIngredientName(item))
                              .includes(normalizeIngredientName(ingredient.name));
                            const isChecked = isIngredientChecked(ingredient);

                            return (
                              <li
                                key={`${ingredient.name}-${ingredient.unit}`}
                                className="list-none"
                              >
                                <label
                                  className={`flex items-center justify-between gap-4 rounded p-2 cursor-pointer ${isChecked
                                    ? "bg-gray-200 text-gray-500 line-through"
                                    : ""
                                    }`}
                                >
                                  <div className="flex items-center gap-2">
                                    <input
                                      type="checkbox"
                                      checked={isChecked}
                                      onChange={() =>
                                        toggleIngredient(ingredient.name)
                                      }
                                    />
                                    <span>
                                      {ingredient.name}
                                      {isInStock && (
                                        <span className="ml-2 rounded bg-green-100 px-2 py-0.5 text-xs text-green-700">
                                          冷蔵庫にあり
                                        </span>
                                      )}
                                    </span>
                                  </div>

                                  <span className="font-semibold">
                                    {formatAmount(
                                      ingredient.amount,
                                      ingredient.unit
                                    )}
                                  </span>
                                </label>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  );
                })}

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    onClick={copyShoppingList}
                    className="rounded bg-gray-800 p-3 font-bold text-white hover:bg-gray-900"
                  >
                    買い物リストをコピー
                  </button>

                  <button
                    onClick={shareToLine}
                    className="rounded bg-green-500 p-3 font-bold text-white hover:bg-green-600"
                  >
                    LINEで共有
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {showResult && (
          <div className="mt-8 border-t pt-6">



            <div className="mt-8 space-y-6">
              <h2 className="text-2xl font-bold mb-4">今週の献立</h2>




            </div>

            {selectedMenus.length === 0 ? (
              <p className="text-gray-600">作る曜日が選択されていません。</p>
            ) : (
              <div className="space-y-3 mb-6">
                {selectedMenus.map((item) => (
                  <div
                    key={item.day}
                    className={`flex items-center justify-between rounded-lg border p-3 ${lockedDays.includes(item.day) ? "border-blue-400 bg-blue-50" : ""
                      }`}
                  >
                    <div>
                      <p className="font-semibold">{item.day}</p>

                      <button
                        type="button"
                        onClick={() => toggleFavoriteMenu(item.menu)}
                        className="flex items-center gap-2 text-left"
                      >
                        <span className="font-bold">{item.menu}</span>
                        <span className="text-xl">
                          {favoriteMenus.includes(item.menu) ? "★" : "☆"}
                        </span>
                      </button>

                      <div className="text-sm text-gray-600">
                        {item.sideDishes.length > 0 && (
                          <p>
                            副菜：
                            {item.sideDishes.map((dish) => dish.name).join("、")}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <button
                        type="button"
                        onClick={() => toggleLockedDay(item.day)}
                        className={`rounded px-3 py-1 text-sm font-bold ${lockedDays.includes(item.day)
                          ? "bg-blue-600 text-white"
                          : "bg-gray-200 text-gray-700"
                          }`}
                      >
                        {lockedDays.includes(item.day) ? "キープ中" : "キープする"}
                      </button>

                      <label className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={includedDays.includes(item.day)}
                          onChange={() => toggleIncludedDay(item.day)}
                        />
                        <span>買い物リストに含める</span>
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mb-6">
              <button
                type="button"
                onClick={regenerateUnlockedMenus}
                className="w-full rounded bg-blue-500 p-3 font-bold text-white hover:bg-blue-600"
              >
                キープ中以外の曜日だけ再抽選する
              </button>
              <button
                type="button"
                onClick={saveCurrentMenusToHistory}
                className="mt-3 w-full rounded bg-green-600 p-3 font-bold text-white hover:bg-green-700"
              >
                今週の献立として保存する
              </button>
            </div>

            <h2 className="text-2xl font-bold mb-4">買い物リスト</h2>

            {groupedShoppingList.length === 0 ? (
              <p className="text-gray-600">
                買い物リストに含める献立がありません。
              </p>
            ) : (
              <div className="space-y-4">
                {groupedShoppingList.map((group) => {
                  const isOpen = openCategories.includes(group.category);

                  return (
                    <div key={group.category}>
                      <button
                        type="button"
                        onClick={() => toggleCategory(group.category)}
                        className="flex w-full items-center justify-between border-b pb-1 mb-2 font-bold"
                      >
                        <span>
                          {isOpen ? "▼" : "▶"} {group.category}
                        </span>
                        <span className="text-sm text-gray-500">
                          {group.ingredients.length}件
                        </span>
                      </button>

                      {isOpen && (
                        <ul className="space-y-2">
                          {group.ingredients.map((ingredient) => {
                            const isInStock = stockIngredients
                              .map((item) => normalizeIngredientName(item))
                              .includes(normalizeIngredientName(ingredient.name));
                            const isChecked = isIngredientChecked(ingredient);

                            return (
                              <li
                                key={`${ingredient.name}-${ingredient.unit}`}
                                className="list-none"
                              >
                                <label
                                  className={`flex items-center justify-between gap-4 rounded p-2 cursor-pointer ${isChecked
                                    ? "bg-gray-200 text-gray-500 line-through"
                                    : ""
                                    }`}
                                >
                                  <div className="flex items-center gap-2">
                                    <input
                                      type="checkbox"
                                      checked={isChecked}
                                      onChange={() =>
                                        toggleIngredient(ingredient.name)
                                      }
                                    />
                                    <span>
                                      {ingredient.name}
                                      {isInStock && (
                                        <span className="ml-2 rounded bg-green-100 px-2 py-0.5 text-xs text-green-700">
                                          冷蔵庫にあり
                                        </span>
                                      )}
                                    </span>
                                  </div>

                                  <span className="font-semibold">
                                    {formatAmount(
                                      ingredient.amount,
                                      ingredient.unit
                                    )}
                                  </span>
                                </label>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  );
                })}

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    onClick={copyShoppingList}
                    className="rounded bg-gray-800 p-3 font-bold text-white hover:bg-gray-900"
                  >
                    買い物リストをコピー
                  </button>

                  <button
                    onClick={shareToLine}
                    className="rounded bg-green-500 p-3 font-bold text-white hover:bg-green-600"
                  >
                    LINEで共有
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="mx-auto mt-2 w-full max-w-2xl">
        <div className="rounded-xl border border-orange-200 bg-orange-50 p-4">
          <div className="mb-2 flex items-start justify-between gap-3">
            <h3 className="text-base font-bold text-orange-800 sm:text-lg">
              忙しい週は時短サービスという選択肢も
            </h3>

            <span className="shrink-0 rounded bg-gray-200 px-2 py-1 text-xs text-gray-600">
              PR
            </span>
          </div>

          <p className="mb-4 text-sm text-gray-700">
            今週は忙しくて献立を考える余裕がない...
            <br />
            そんなときは宅配サービスを活用する方法もあります。
          </p>

          <div className="grid gap-4 md:grid-cols-2">

            {/* ヨシケイ */}
            <div className="rounded-lg border border-orange-200 bg-white p-4">
              <h4 className="mb-2 font-bold text-orange-700">
                🥕 ヨシケイ
              </h4>

              <ul className="mb-4 text-sm text-gray-700">
                <li>✓ 買い物不要</li>
                <li>✓ 約20分で調理</li>
                <li>✓ 家族向けミールキット</li>
              </ul>

              <a
                href={YOSHIKEI_URL}
                target="_blank"
                rel="sponsored noopener noreferrer"
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.gtag?.("event", "affiliate_click", {
                      affiliate_name: "yoshikei",
                    });
                  }
                }}
                className="inline-block rounded-lg bg-orange-500 px-4 py-2 font-bold text-white hover:bg-orange-600"
              >
                お試しセットを見る
              </a>
            </div>

            {/* ワタミ */}
            <div className="rounded-lg border border-green-200 bg-white p-4">
              <h4 className="mb-2 font-bold text-green-700">
                🍱 ワタミの宅食ダイレクト
              </h4>

              <ul className="mb-4 text-sm text-gray-700">
                <li>✓ レンジで温めるだけ</li>
                <li>✓ 調理不要</li>
                <li>✓ 忙しい平日に便利</li>
              </ul>

              <a
                href={WATAMI_URL}
                target="_blank"
                rel="sponsored noopener noreferrer"
                onClick={() => {
                  window.gtag?.("event", "affiliate_click", {
                    affiliate_name: "watami",
                  });
                }}
                className="inline-block rounded-lg bg-green-600 px-4 py-2 font-bold text-white hover:bg-green-700"
              >
                初回割引を見る
              </a>
            </div>

          </div>
        </div>
      </div>
      <footer className="mx-auto mt-6 w-full max-w-2xl pb-4 text-center text-sm text-gray-500">
        <a href="/guide/weekly-menu" className="underline hover:text-gray-700">
          一週間の献立の決め方
        </a>
        <span className="mx-2">｜</span>
        <a href="/privacy" className="underline hover:text-gray-700">
          プライバシーポリシー
        </a>
        <p className="mt-2">今週の晩ご飯どうする？</p>
      </footer>
    </main>
  );
}