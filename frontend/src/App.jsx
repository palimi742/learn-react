import MovieCard from "./components/MovieCard";
import "./App.css";

function App() {
  const movieNumber = 1;

  return (
    /*This is called a fragment that wraps a component. 
  It's a placeholder for a parent element <>*/
    <>
      {movieNumber === 1 ? (
        <MovieCard movie={{ title: "Tim's Film", release_date: "2024" }} />
      ) : (
        <MovieCard movie={{ title: "John's Film", release_date: "2021" }} />
      )}
    </>
  );
}

export default App;
