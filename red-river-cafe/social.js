// The cafe's own Instagram videos, @redrivercafeaustin.
// Views, likes and comments: Ivan's Apify research, December 28, 2026 (3,618 views, 101 likes, 14 comments).
// Dates and captions: read from the public posts the same day.
// To show a real cover or video here, the owner approves the file and its path goes in `media`.
const POSTS = [
  { id: 'tradition', code: 'DcBJ-MKhpIM', views: 660, likes: 23, comments: 1, date: '2026-08-14', kind: 'story', en: 'Austin tradition since 1982', es: 'Tradición de Austin desde 1982', q: 'Some things are better when they never change.', item: 'two-eggs', media: null },
  { id: 'chocolate', code: 'DeHDY3ItQoC', views: 549, likes: 17, comments: 2, date: '2026-10-05', kind: 'drink', en: 'Hot chocolate', es: 'Chocolate caliente', q: 'Some things just feel better on a rainy day.', item: 'hot-chocolate', media: null },
  { id: 'slow', code: 'DfkOxysh8jd', views: 539, likes: 5, comments: 0, date: '2026-11-10', kind: 'drink', en: 'Coffee and relaxation', es: 'Café y calma', q: 'A little coffee, a little reading, and a reminder to slow down.', item: 'latte-or-cappuccino', media: null },
  { id: 'morning', code: 'Dd9C8NUhGTQ', views: 536, likes: 19, comments: 4, date: '2026-10-01', kind: 'drink', en: 'Morning coffee', es: 'Café de la mañana', q: 'Un cafecito bonito bonito...', item: 'hot-coffee', media: null },
  { id: 'newyear', code: 'Dhfs7SSBvFx', views: 387, likes: 9, comments: 1, date: '2026-12-28', kind: 'offer', en: "New Year's promotion", es: 'Promoción de Año Nuevo', q: "New Year's plans? We've got breakfast and lunch covered!", go: 'season', media: null },
  { id: 'mocha', code: 'DgX6JYDhNLa', views: 375, likes: 10, comments: 0, date: '2026-11-30', kind: 'drink', en: 'Mocha', es: 'Moca', q: 'Sometimes, happiness is as simple as seeing a mocha walk by.', item: 'mocha-espresso', media: null },
  { id: 'rudolph', code: 'DhQgWvIhITu', views: 333, likes: 9, comments: 1, date: '2026-12-22', kind: 'food', en: 'Holiday pancakes', es: 'Hot cakes navideños', q: 'Making sweet memories, one pancake at a time.', item: 'single-pancake', media: null },
  { id: 'weekend', code: 'DdMGUCPO20x', views: 239, likes: 9, comments: 5, date: '2026-09-12', kind: 'offer', en: 'Weekend breakfast', es: 'Desayuno de fin de semana', q: 'Good breakfast! Cold mimosas! Great company!', item: 'short-stack-combo', media: null }
];
const postUrl = p => `https://www.instagram.com/p/${p.code}/`;
const engaged = p => (p.likes + p.comments) / p.views;
const SOCIAL = { views: 3618, likes: 101, comments: 14 };
