
const movies = [
  {
    id: 1,
    title: "Inception",
    releaseDate: "2010-07-16",
    rating: 8.8,
    image:
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400",
  },
  {
    id: 2,
    title: "Interstellar",
    releaseDate: "2014-11-07",
    rating: 8.6,
    image:
      "https://images.unsplash.com/photo-1502136969935-8d0712d48f4b?w=400",
  },
  {
    id: 3,
    title: "The Dark Knight",
    releaseDate: "2008-07-18",
    rating: 9.0,
    image:
      "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=400",
  },
  {
    id: 4,
    title: "Avengers: Endgame",
    releaseDate: "2019-04-26",
    rating: 8.4,
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400",
  },
  {
    id: 5,
    title: "Joker",
    releaseDate: "2019-10-04",
    rating: 8.5,
    image:
      "https://images.unsplash.com/photo-1542206395-9feb3edaa68d?w=400",
  },
];

function App() {
  return (
    <div>
      <MovieList />
    </div>
  );
}

function MovieList(){
  return <ul>
    {movies.map(movie => <Movies movie={movie}/>)}
  </ul>
}

function Movies({movie}){
  return<li>
        <img src={movie.image} alt={movie.title}/>
        <h3>{movie.title}</h3>
        <span>Release Date: {movie.releaseDate}</span>
        <span>Rating: {movie.rating}</span>        
  </li>
}

export default App;
