const series = [
    {
        title: "Breaking Bad",
        year: 2008,
        genre: "Crime",
        rating: 9.5,
        seasons: 5,
        duration: 47,
        finished: true,
        actors: ["Bryan Cranston", "Aaron Paul"],
        country: "USA"
    },
    {
        title: "Game of Thrones",
        year: 2011,
        genre: "Fantasy",
        rating: 9.2,
        seasons: 8,
        duration: 55,
        finished: true,
        actors: ["Emilia Clarke", "Kit Harington"],
        country: "USA"
    },
    {
        title: "Stranger Things",
        year: 2016,
        genre: "Sci-Fi",
        rating: 8.7,
        seasons: 4,
        duration: 50,
        finished: false,
        actors: ["Millie Bobby Brown", "Finn Wolfhard"],
        country: "USA"
    },
    {
        title: "The Walking Dead",
        year: 2010,
        genre: "Horror",
        rating: 8.1,
        seasons: 11,
        duration: 45,
        finished: true,
        actors: ["Andrew Lincoln", "Norman Reedus"],
        country: "USA"
    },
    {
        title: "Sherlock",
        year: 2010,
        genre: "Detective",
        rating: 9.1,
        seasons: 4,
        duration: 90,
        finished: true,
        actors: ["Benedict Cumberbatch", "Martin Freeman"],
        country: "UK"
    },
    {
        title: "Dark",
        year: 2017,
        genre: "Sci-Fi",
        rating: 8.8,
        seasons: 3,
        duration: 60,
        finished: true,
        actors: ["Louis Hofmann"],
        country: "Germany"
    },
    {
        title: "The Boys",
        year: 2019,
        genre: "Action",
        rating: 8.7,
        seasons: 4,
        duration: 55,
        finished: false,
        actors: ["Karl Urban", "Jack Quaid"],
        country: "USA"
    },
    {
        title: "Friends",
        year: 1994,
        genre: "Comedy",
        rating: 8.9,
        seasons: 10,
        duration: 22,
        finished: true,
        actors: ["Jennifer Aniston", "Courteney Cox"],
        country: "USA"
    },
    {
        title: "House of the Dragon",
        year: 2022,
        genre: "Fantasy",
        rating: 8.6,
        seasons: 2,
        duration: 60,
        finished: false,
        actors: ["Paddy Considine"],
        country: "USA"
    },
    {
        title: "Chernobyl",
        year: 2019,
        genre: "Drama",
        rating: 9.4,
        seasons: 1,
        duration: 70,
        finished: true,
        actors: ["Jared Harris", "Stellan Skarsgård"],
        country: "USA"
    }
];

// 1. Название и рейтинг каждого сериала
series.forEach(s =>
    console.log(`${s.title} — рейтинг: ${s.rating}`)
);

// 2. Новый массив строк
const formattedSeries = series.map(
    s => `${s.title} (${s.year}) — ${s.seasons} сезонов`
);
console.log(formattedSeries);

// 3. Сериалы, которые ещё не закончены
const unfinished = series.filter(s => !s.finished);
console.log(unfinished);

// 4. Первый сериал с более чем 5 сезонами
const moreThanFiveSeasons = series.find(s => s.seasons > 5);
console.log(moreThanFiveSeasons);

// 5. Есть ли сериал с рейтингом выше 9
const hasHighRating = series.some(s => s.rating > 9);
console.log(hasHighRating);

// 6. Все ли сериалы после 2000 года
const allAfter2000 = series.every(s => s.year > 2000);
console.log(allAfter2000);

// 7. Средний рейтинг всех сериалов
const averageRating =
    series.reduce((sum, s) => sum + s.rating, 0) / series.length;
console.log(averageRating);

// 8. Сортировка по рейтингу (по убыванию)
const sortedByRating = [...series].sort((a, b) => b.rating - a.rating);
console.log(sortedByRating);