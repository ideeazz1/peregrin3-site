// Read from the cafe's own online ordering page on December 28, 2026.
// [name, price, English note, Spanish note]
const MENU = [
 ['Breakfast', 'Desayuno', [
  ['Two Eggs', 12, 'Add bacon, ham or sausage for a little more.', 'Agrega tocino, jamón o salchicha por un poco más.'],
  ['Chicken Fried Steak & Eggs', 15.5, 'Eggs your way, English muffin or wheat toast, and a side of hash browns, home fries, black beans or fruit.', 'Huevos a tu gusto, English muffin o pan integral tostado, y hash browns, papas, frijoles negros o fruta.'],
  ['New York Strip Steak & Eggs', 17.5, 'Steak cooked how you like it, eggs, toast or English muffin, and a side.', 'Bistec al término que prefieras, huevos, pan tostado o English muffin y una guarnición.'],
  ['Chopped Steak & Eggs', 14, 'Ground beef with two eggs any style.', 'Carne molida con dos huevos a tu gusto.'],
  ['Migas', 12.5, 'Two eggs scrambled with tomato, onion, bell pepper and cheddar. Corn or flour tortillas.', 'Dos huevos revueltos con jitomate, cebolla, pimiento y queso cheddar. Tortillas de maíz o de harina.'],
  ['American Scramble', 12, 'Two scrambled eggs with sausage, bacon or ham.', 'Dos huevos revueltos con salchicha, tocino o jamón.'],
  ['Italian Scrambled', 12, 'Two eggs with mushroom and tomato.', 'Dos huevos con champiñones y jitomate.'],
  ['Scrambled Your Way', 12.5, 'Two scrambled eggs with any two add-ons.', 'Dos huevos revueltos con dos ingredientes a elegir.'],
  ['Avocado Toast', 12, 'Salt, pepper and lime, with tomato, egg, bacon, sausage or ham.', 'Sal, pimienta y limón, con jitomate, huevo, tocino, salchicha o jamón.']]],
 ['Pancakes & French toast', 'Hot cakes y pan francés', [
  ['Short Stack Combo', 15.5, 'Two pancakes, two eggs, and bacon, sausage or fruit.', 'Dos hot cakes, dos huevos y tocino, salchicha o fruta.'],
  ['Full Stack Combo', 18.5, 'Three pancakes, two eggs, and bacon, sausage or fruit.', 'Tres hot cakes, dos huevos y tocino, salchicha o fruta.'],
  ['Single Pancake Combo', 12.5, 'One pancake, two eggs, and bacon, sausage or fruit.', 'Un hot cake, dos huevos y tocino, salchicha o fruta.'],
  ['French Toast Combo', 15.5, 'French toast, two eggs, and bacon, sausage or fruit.', 'Pan francés, dos huevos y tocino, salchicha o fruta.'],
  ['Full Stack', 13.5, 'Three pancakes, buttermilk or multigrain.', 'Tres hot cakes, de suero de leche o multigrano.'],
  ['Short Stack', 10.5, 'Two pancakes, buttermilk or multigrain.', 'Dos hot cakes, de suero de leche o multigrano.'],
  ['Single Pancake', 7.5, 'Buttermilk or multigrain.', 'De suero de leche o multigrano.'],
  ['French Toast', 10.5, 'Add sausage, bacon or ham for a little more.', 'Agrega salchicha, tocino o jamón por un poco más.'],
  ['Oatmeal', 7.5, 'Add raisins or blueberries.', 'Agrega pasas o moras azules.'],
  ['Oatmeal Combo', 12.5, 'Brown sugar, milk, and blueberries or raisins.', 'Azúcar morena, leche y moras azules o pasas.']]],
 ['Omelettes', 'Omelettes', [
  ['The Denver', 13, 'Sautéed onion, bell pepper, ham and cheese.', 'Cebolla salteada, pimiento, jamón y queso.'],
  ['The Southern', 13, 'Bell pepper, onion, jalapeño, black beans, corn chips, sour cream, tomato and cheese.', 'Pimiento, cebolla, jalapeño, frijoles negros, totopos de maíz, crema, jitomate y queso.'],
  ['The California', 13, 'Avocado, tomato and Swiss cheese.', 'Aguacate, jitomate y queso suizo.'],
  ['The ABC', 13, 'Avocado, bacon and cheddar.', 'Aguacate, tocino y queso cheddar.'],
  ['The Santa Barbara', 13, 'Sausage, onion, mushroom and pepper jack.', 'Salchicha, cebolla, champiñones y queso pepper jack.'],
  ['Yankee Omelet', 13, 'Spinach, olives, mushrooms, onions and feta.', 'Espinaca, aceitunas, champiñones, cebolla y queso feta.'],
  ['The Veggie', 13, 'Onion, bell pepper, tomato, mushroom and cheese.', 'Cebolla, pimiento, jitomate, champiñones y queso.'],
  ['Ham, Bacon or Mushroom', 12, 'With an English muffin or wheat toast.', 'Con English muffin o pan integral tostado.'],
  ['Cheese Omelet', 11, 'With an English muffin or wheat toast.', 'Con English muffin o pan integral tostado.']]],
 ['Tacos', 'Tacos', [
  ['Breakfast Taco', 6, 'Egg, potato and sausage.', 'Huevo, papa y salchicha.'],
  ['Brenham Taco', 6.5, 'Potato, sausage, bacon, egg, jalapeño and cheddar.', 'Papa, salchicha, tocino, huevo, jalapeño y queso cheddar.'],
  ['Garden Black Bean Taco', 6.5, 'Black beans, avocado, tomato and cheddar.', 'Frijoles negros, aguacate, jitomate y queso cheddar.'],
  ['Veggie Taco', 6, 'Egg, tomato, cheese and potato.', 'Huevo, jitomate, queso y papa.'],
  ['Design Your Own Taco', 6, 'Any three ingredients on corn or flour.', 'Tres ingredientes en maíz o harina.']]],
 ['Burgers', 'Hamburguesas', [
  ['Red River Burger', 13.5, 'Swiss cheese, bacon, lettuce, tomato and onion.', 'Queso suizo, tocino, lechuga, jitomate y cebolla.'],
  ['Texas Spicy Burger', 13.5, 'Pepper jack, fresh jalapeño, avocado, chipotle mayo, lettuce, tomato and onion.', 'Pepper jack, jalapeño fresco, aguacate, mayonesa de chipotle, lechuga, jitomate y cebolla.'],
  ['Old Fashion Burger', 13.5, 'Swiss cheese, grilled mushrooms, grilled onions, lettuce and tomato.', 'Queso suizo, champiñones y cebolla a la plancha, lechuga y jitomate.'],
  ['British Burger', 12.5, 'Grilled onions and steak sauce.', 'Cebolla a la plancha y salsa para carne.'],
  ['Great Burger', 12, 'Pickles, lettuce, tomato and onion.', 'Pepinillos, lechuga, jitomate y cebolla.'],
  ['Chipotle Chicken Burger', 14, 'Spiced chicken patty, chipotle sauce, lettuce and tomato, with a side.', 'Pollo sazonado, salsa de chipotle, lechuga y jitomate, con guarnición.'],
  ['Buffalo Chicken Burger', 14, 'With home fries, soup, salad, fruit or fries.', 'Con papas, sopa, ensalada, fruta o papas fritas.'],
  ['Veggie Burger', 13, 'With grilled onions and mushrooms, or avocado.', 'Con cebolla y champiñones a la plancha, o aguacate.']]],
 ['Sandwiches', 'Sándwiches', [
  ['Avocado Turkey Club', 13, 'Avocado, turkey, bacon, lettuce, tomato, mayo and American cheese on toasted wheat.', 'Aguacate, pavo, tocino, lechuga, jitomate, mayonesa y queso americano en pan integral.'],
  ['Turkey Club', 12.5, 'Turkey, bacon, lettuce, tomato, mayo and American cheese.', 'Pavo, tocino, lechuga, jitomate, mayonesa y queso americano.'],
  ['Patty Melt', 12.5, 'Grilled onions if you ask.', 'Con cebolla a la plancha si la pides.'],
  ['Egg BLT', 12.5, 'Bacon, lettuce, tomato, egg and mayo.', 'Tocino, lechuga, jitomate, huevo y mayonesa.'],
  ['Avocado BLT', 13, 'Avocado, bacon, lettuce, tomato and mayo.', 'Aguacate, tocino, lechuga, jitomate y mayonesa.'],
  ['Double BLT Club', 12, 'Three layers of toasted wheat.', 'Tres capas de pan integral tostado.'],
  ['Veggie Club', 11.5, 'Sautéed mushroom, avocado, Swiss, lettuce and tomato.', 'Champiñones salteados, aguacate, queso suizo, lechuga y jitomate.'],
  ['BLT', 11, 'Bacon, lettuce, tomato and mayo on toasted wheat.', 'Tocino, lechuga, jitomate y mayonesa en pan integral.'],
  ['Classic Grilled Cheese', 8, '', ''],
  ['Grilled Cheese with Extras', 9.5, 'Pick one pair: avocado and bacon, avocado and tomato, ham and tomato, spinach and egg, bacon and tomato, turkey and avocado, or bacon and egg.', 'Elige un par: aguacate y tocino, aguacate y jitomate, jamón y jitomate, espinaca y huevo, tocino y jitomate, pavo y aguacate, o tocino y huevo.']]],
 ['Pitas & quesadillas', 'Pitas y quesadillas', [
  ['Steak Philly Pita', 11, 'Steak, mushrooms, onion, tomato, bell pepper and melted Swiss.', 'Bistec, champiñones, cebolla, jitomate, pimiento y queso suizo derretido.'],
  ['Greek Lamb Pita', 11, 'Lettuce, onion, tomato, feta and tzatziki.', 'Lechuga, cebolla, jitomate, queso feta y tzatziki.'],
  ['Chicken Pita', 11, 'Chicken, mushrooms, onions, tomato, bell pepper and melted Swiss.', 'Pollo, champiñones, cebolla, jitomate, pimiento y queso suizo derretido.'],
  ['Greek Chicken Pita', 11, 'Grilled chicken, feta, black olives, tomato and greens.', 'Pollo a la parrilla, queso feta, aceitunas negras, jitomate y hojas verdes.'],
  ['Mid-East Falafel Pita', 11, 'Falafel, lettuce, tomato, olives and feta.', 'Falafel, lechuga, jitomate, aceitunas y queso feta.'],
  ['Chicken Quesadilla & Black Beans', 12, 'Tomato, onion, bell pepper and cheddar.', 'Jitomate, cebolla, pimiento y queso cheddar.'],
  ['Veggie Quesadilla & Black Beans', 12, 'Spinach, tomato, onion, mushroom and Swiss.', 'Espinaca, jitomate, cebolla, champiñones y queso suizo.']]],
 ['Starters & salads', 'Entradas y ensaladas', [
  ['Cheese Onion Hash Browns', 5.5, 'Sautéed onions, green bell pepper and cheddar.', 'Cebolla salteada, pimiento verde y queso cheddar.'],
  ['Seasoned Grilled Potatoes', 6, 'Home fries with cheddar, green onion and jalapeños.', 'Papas con queso cheddar, cebollín y jalapeños.'],
  ['Black Bean Nachos', 8.5, 'Melted cheese, jalapeño, tomato and green onion.', 'Queso derretido, jalapeño, jitomate y cebollín.'],
  ['Cheesy Cajun Fries', 5.5, '', ''],
  ['Chips & Homemade Salsa', 4, '', ''],
  ['Mexican Chicken Salad', 12.6, 'Grilled chicken, tomato, black beans, avocado, cheddar and tortilla chips.', 'Pollo a la parrilla, jitomate, frijoles negros, aguacate, queso cheddar y totopos.'],
  ['Cobb Salad', 12.5, 'Grilled chicken, cheese and avocado over field greens.', 'Pollo a la parrilla, queso y aguacate sobre hojas verdes.'],
  ['Falafel Salad', 12, 'Mixed greens, olives, feta and onion.', 'Hojas verdes, aceitunas, queso feta y cebolla.'],
  ['House Salad', 4.5, 'Field greens with tomato and carrots.', 'Hojas verdes con jitomate y zanahoria.']]],
 ['Drinks & dessert', 'Bebidas y postres', [
  ['Hot Coffee', 3.5, '', ''], ['Cold Brew', 4.5, '', ''],
  ['Mocha Espresso', 5.5, 'Mexican chocolate, coffee and whipped cream.', 'Chocolate mexicano, café y crema batida.'],
  ['Latte or Cappuccino', 5, 'Hot or iced.', 'Caliente o con hielo.'],
  ['Espresso', 3.5, 'Double shot $4.50.', 'Doble, $4.50.'],
  ['Chai Latte', 4.5, 'Hot or iced.', 'Caliente o con hielo.'],
  ['Hot Chocolate', 3.5, 'With whipped cream.', 'Con crema batida.'],
  ['Orange Sunrise', 4, 'Orange juice and Sprite.', 'Jugo de naranja y Sprite.'],
  ['Lemonade or Limeade', 3.5, '', ''], ['Tea', 3.5, 'Hot, sweet iced or unsweet iced.', 'Caliente, helado dulce o helado sin azúcar.'],
  ['Juice or Soda', 3.25, '', ''], ['Milk', 3, 'Chocolate milk $3.50.', 'Con chocolate, $3.50.'],
  ['Key Lime Pie', 4.5, '', ''], ['Cheesecake', 6, '', '']]]
];

// Diet marks come from the ingredients listed above. They are not allergy advice.
const VEG = new Set(['two-eggs', 'migas', 'italian-scrambled', 'scrambled-your-way', 'avocado-toast', 'full-stack', 'short-stack', 'single-pancake', 'french-toast', 'oatmeal', 'oatmeal-combo', 'the-california', 'yankee-omelet', 'the-veggie', 'cheese-omelet', 'garden-black-bean-taco', 'veggie-taco', 'design-your-own-taco', 'veggie-burger', 'veggie-club', 'classic-grilled-cheese', 'mid-east-falafel-pita', 'veggie-quesadilla-black-beans', 'cheese-onion-hash-browns', 'seasoned-grilled-potatoes', 'black-bean-nachos', 'cheesy-cajun-fries', 'chips-homemade-salsa', 'falafel-salad', 'house-salad']);
const PORK = new Set(['american-scramble', 'the-denver', 'the-abc', 'the-santa-barbara', 'breakfast-taco', 'brenham-taco', 'red-river-burger', 'avocado-turkey-club', 'turkey-club', 'egg-blt', 'avocado-blt', 'double-blt-club', 'blt']);
const HOT = new Set(['the-southern', 'the-santa-barbara', 'brenham-taco', 'texas-spicy-burger', 'chipotle-chicken-burger', 'buffalo-chicken-burger', 'seasoned-grilled-potatoes', 'black-bean-nachos', 'cheesy-cajun-fries']);
// Sample photos from Unsplash, loaded from Unsplash under its license. [photo, photographer, drawing used if the photo can't load, crop]
const PHOTO = {
  'two-eggs': ['1734770205674-d117e4ba7926', 'Snappr', 'eggs'],
  'new-york-strip-steak-eggs': ['1676037150429-77d231b14c4e', 'Orkun Orcan', 'steak'],
  'full-stack-combo': ['1534255536879-fa4b8f173d74', 'Joy Real', 'stack', '&crop=focalpoint&fp-x=.46&fp-y=.47&fp-z=1.6'],
  'single-pancake-combo': ['1471477985614-a55f7db053db', 'Gabriel Gurrola', 'stack', '&crop=focalpoint&fp-x=.53&fp-y=.52&fp-z=2.3'],
  'french-toast-combo': ['1639108094328-2b94a49b1c2e', 'Dorrell Tibbs', 'toast'],
  'the-veggie': ['1677844592730-ce9c936d8f1a', 'Karolin Baitinger', 'omelet'],
  'design-your-own-taco': ['1731090389654-f84a8d454046', 'Snappr', 'taco'],
  'red-river-burger': ['1591336277932-f0579b75992b', 'Zachary Spears', 'burger'],
  'turkey-club': ['1567234669003-dce7a7a88821', 'Suea Sivilaisith', 'club'],
  'classic-grilled-cheese': ['1528736235302-52922df5c122', 'Pixzolo Photography', 'club'],
  'greek-lamb-pita': ['1676300187347-6f60002fd83e', 'Orkun Orcan', 'pita'],
  'veggie-quesadilla-black-beans': ['1618040996337-56904b7850b9', 'Lottie Griffiths', 'quesadilla'],
  'cobb-salad': ['1605291535557-4fc6bb3b4d00', 'logan jeffrey', 'salad'],
  'black-bean-nachos': ['1582169296194-e4d644c48063', 'Coffeefy Workafe', 'nachos'],
  'cold-brew': ['1461023058943-07fcbe16d735', 'Demi DeHerrera', 'iced'],
  'key-lime-pie': ['1641848421525-e1da6f1b67aa', 'Léo Roza', 'pie'],
  'truck': ['1599974579688-8dbdd335c77f', 'Jeswin Thomas', 'taco']
};
const ITEMS = {};
MENU.forEach((m, c) => m[2].forEach(d => { const id = slug(d[0]); ITEMS[id] = { id, cat: c, name: d[0], price: d[1], en: d[2], es: d[3], veg: VEG.has(id) || c === 8, pork: PORK.has(id), hot: HOT.has(id) }; }));
const priceOf = id => RRC.s.special.on && RRC.s.special.id === id ? RRC.s.special.price : RRC.s.prices[id] ?? ITEMS[id].price;
const photo = (id, w, h, alt = '') => { const p = PHOTO[id]; return `<span class="ph">${ART.dish(p[2])}<img src="https://images.unsplash.com/photo-${p[0]}?w=${w}&h=${h}&fit=crop&q=72&auto=format${p[3] || ''}" width="${w}" height="${h}" alt="${alt}" loading="lazy" onerror="this.remove()"></span>`; };
