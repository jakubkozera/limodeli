const categories = [
  {
    id: "naszyjniki", name: "Naszyjniki", image: "jablka",
    description: "Miniaturowe jabłka, gruszki i borówki lepię z gliny polimerowej. Nawlekam je na sznury drobnych koralików, pereł i kamieni."
  },
  {
    id: "kolczyki", name: "Kolczyki", image: "mak-profil",
    description: "Kwiaty z gliny polimerowej na długich, delikatnych zawieszkach. Każdy płatek formuję osobno, dlatego nawet w parze nie ma dwóch identycznych kwiatów."
  },
  {
    id: "bransoletki", name: "Bransoletki", image: "morela",
    description: "Drobne kwiaty wśród perełek, tym razem na nadgarstek. Do zapytania o bransoletkę dopisz obwód nadgarstka i ulubiony kolor płatków."
  },
  {
    id: "komplety", name: "Komplety", image: "rumianek",
    description: "Jeden kwiat w dwóch odsłonach. W kompletach ten sam motyw powraca w kolczykach i na zawieszce naszyjnika."
  },
  {
    id: "pierscionki", name: "Pierścionki", image: "jablon",
    description: "Małe kwiaty na cienkich obrączkach. Jeśli masz już ulubioną parę kolczyków Li Modeli, możemy dobrać do niej odcień pierścionka."
  },
  {
    id: "kolekcja-slubna", name: "Kolekcja ślubna", image: "anemony",
    description: "Ślubne kolczyki i naszyjniki w odcieniach bieli i kremu. Inspiracją dla kształtu i koloru kwiatów może być Twój bukiet ślubny."
  }
];

const products = [
  {
    id: "mak", name: "Kolczyki Różowy Mak", category: "kolczyki", price: 149,
    image: "mak-profil", second: "mak",
    alt: "Różowy kwiat z ciemnym środkiem na długiej złocistej zawieszce",
    description: "Duże, pudroworóżowe kwiaty kołyszą się tuż przy szyi. Płatki mają lekko pofalowane brzegi, a w środku kryją się drobne, malinowe pręciki."
  },
  {
    id: "jablka", name: "Naszyjnik Jabłka", category: "naszyjniki", price: 219,
    alt: "Naszyjnik z miniaturowymi jabłkami i różowymi kamieniami na tle koronki",
    description: "Rząd miniaturowych jabłek w odcieniach od kremowego po różowy. Delikatny rumieniec na każdym owocu podkreśla kolor koralików z rodonitu."
  },
  {
    id: "gruszki", name: "Naszyjnik Gruszki", category: "naszyjniki", price: 239,
    alt: "Pastelowa gruszka, malina i figi na sznurze jasnych koralików",
    description: "Jasna gruszka w towarzystwie malin i fioletowych fig. Kolory owoców z gliny polimerowej cieniuję pastelami."
  },
  {
    id: "owoce", name: "Naszyjnik Owocowe Lato", category: "naszyjniki", price: 229,
    alt: "Jasne koraliki i kolorowe owoce z gliny na dłoni nad morzem",
    description: "Malinowy róż przechodzi w pomarańcz i słoneczną żółć. Półprzezroczyste koraliki tworzą jasne tło dla soczystych owoców."
  },
  {
    id: "borowki", name: "Naszyjnik Borówki", category: "naszyjniki", price: 229,
    alt: "Naszyjnik z granatowymi borówkami i kolorowymi owocami w świetle zachodzącego słońca",
    description: "Pomysł na ten naszyjnik przyszedł prosto z mojego ogródka. Granatowe borówki z gliny zestawiłam z jasnymi, ciepłymi kolorami lata."
  },
  {
    id: "bez", name: "Kolczyki Lilak", category: "kolczyki", price: 129, preview: true,
    alt: "Dwa liliowe kwiaty jeden pod drugim na każdym kolczyku",
    description: "Dwie pary drobnych kwiatów w odcieniach bzu. Złociste detale podkreślają lawendowy kolor płatków."
  },
  {
    id: "morela", name: "Bransoletka Morela", category: "bransoletki", price: 119, preview: true,
    alt: "Bransoletka z perłowych koralików z morelowym kwiatem",
    description: "Jeden morelowy kwiat na sznurku drobnych, nieregularnych perełek. Ciepły środek kwiatu nawiązuje do złocistego zapięcia."
  },
  {
    id: "rumianek", name: "Komplet Rumianek", category: "komplety", price: 199, preview: true,
    alt: "Naszyjnik i kolczyki w kształcie jasnożółtych kwiatów",
    description: "Delikatny łańcuszek z kwiatową zawieszką i pasujące do niego kolczyki na sztyftach. Płatki mają odcień maślanej żółci."
  },
  {
    id: "jablon", name: "Pierścionek Kwiat Jabłoni", category: "pierscionki", price: 89, preview: true,
    alt: "Drobny różowy kwiat na cienkiej złocistej obrączce",
    description: "Pięć różowych płatków i maleńki złocisty środek. Na smukłej obrączce kwiat przypomina świeżo otwarty pąk jabłoni."
  },
  {
    id: "anemony", name: "Kolczyki ślubne Anemony", category: "kolczyki", bridal: true, price: 169, preview: true,
    alt: "Białe ślubne kolczyki z falistymi płatkami na złocistych haczykach",
    description: "Duże, kremowobiałe kwiaty o falistych brzegach. Cienkie zawieszki pozwalają im swobodnie poruszać się przy twarzy."
  },
  {
    id: "gardenia", name: "Naszyjnik ślubny Gardenia", category: "naszyjniki", bridal: true, price: 249, preview: true,
    alt: "Ślubny naszyjnik z białym kwiatem między drobnymi perełkami",
    description: "Warstwy białych płatków układają się wokół złocistego środka. Kwiat osadzony jest pośrodku sznura małych perełek."
  }
].map(product => ({ image: product.id, ...product, url: `/produkt/${product.id}/` }));

for (const category of categories) {
  category.url = `/${category.id}/`;
  category.products = products.filter(p => category.id === "kolekcja-slubna" ? p.bridal : p.category === category.id);
}

export default {
  instagram: "https://www.instagram.com/li.modeli/",
  categories, products,
  collections: [
    { id: "sklep", name: "Cała biżuteria", description: "Kwiaty i miniaturowe owoce z gliny polimerowej. Odkryj biżuterię Li Modeli i wybierz swój wzór.", products },
    ...categories
  ],
  bases: ["Perłowa", "Różowa", "Zielona"],
  fruits: ["Malina", "Gruszka", "Jabłko", "Borówka", "Pomarańcza"]
};
