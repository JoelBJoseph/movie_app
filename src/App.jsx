import React, {useEffect} from 'react';
import Search from "./components/Search.jsx";
import Spinner from "./components/Spinner.jsx";
import MovieCard from "./components/MovieCard.jsx";

const API_BASE_URL = 'https://api.themoviedb.org/3';

const API_KEY = import.meta.env.API_KEY;

const API_OPTIONS = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiMmMzOTM3NzMwZGQ5NDgzMzhlYmRmMmY1NzVmNGIzMiIsIm5iZiI6MTc2OTg1OTMxOC4wMjIsInN1YiI6IjY5N2RlOGY1Yjc1YTk4MDkxOTNlNGUxOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.xYuhY9aCTYtivD_068wFdMmptaM18druATdYf1Ut1xQ'
    }
}

const App = () => {

    const [searchTerm, setSearchTerm] = React.useState('');
    const [errorMessage, setErrorMessage] = React.useState('');
    const [movieList, setMovieList] = React.useState([]);
    const [loading, setLoading] = React.useState(false);

    const fetchMovies = async (query = '') => {

        setLoading(true);
        setErrorMessage('');

        try {
            const endpoint = query
                                    ? `${API_BASE_URL}/search/movie?query=${encodeURI(query)}`
                                    : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

            const response = await fetch(endpoint, API_OPTIONS);

            if (!response.ok) {
                    throw new Error('Could not fetch movies');
            }

            const data = await response.json();

            if (data.Response === 'False') {
                throw new Error('Could not fetch movies results');
            }

            setMovieList(data.results);
        }catch(e){
            console.log(`Error fetching movies: ${e}`);
            setErrorMessage('Error fetching movies. Please try again');
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchMovies(searchTerm);
    }, [searchTerm]);

    return (
        <main>
            <div className={'pattern'} />

            <div className={'wrapper'}>
                <header>
                    <img src={"./hero.png"} alt="" />
                    <h1>Find <span className={'text-gradient'}>Movies</span> You'll Enjoy
                        Without the Hassle</h1>
                    <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                </header>

                <section className={'all-movies'}>
                    <h2>All Movies</h2>

                    {loading ? (
                        <Spinner />
                    ): errorMessage ? (
                        <p className={'text-red-500'}>{errorMessage}</p>
                    ): (
                        <ul>
                            {movieList.map((movie) => (
                                < MovieCard key={movie.id} movie={movie}/>
                            ))}
                        </ul>
                    )}

                </section>

            </div>

        </main>
    );
};

export default App;
