import { useState } from 'react'
import './MovieApp.css'

export const MovieApp = () => {

    const [search, setSearch] = useState('')
    const [movieList, setMovieList] = useState([])

    const URL_BASE = 'https://api.themoviedb.org/3/search/movie'
    const API_KEY = 'import.meta.env.VITE_API_KEY'

    const handleInputChange = (e) => {
        setSearch(e.target.value)
    }

    const handleSudmit = (e) => {
        e.preventDefault()
        fetchMovies()
    }

    const fetchMovies = async () => {

        try {
            const response = await fetch(`${URL_BASE}?api_key=${API_KEY}&query=${search}`)
            const data = await response.json()
            setMovieList(data.results)
            console.log(data.results)
        } catch (error) {
            console.error('Error fetching movies:', error)
        }
    }

    return (

        <div className="container">
            <h1 className="title">Search Movie</h1>

            <form onSubmit={handleSudmit}>

                <input
                    type="text"
                    placeholder="Avengers, Star Wars, The Matrix..."
                    value={search}
                    onChange={handleInputChange}
                />

                <button className='search-button'>Search</button>
            </form>

            {movieList &&
                <div className="movie-list">
                    {movieList.map(movie => (

                        <div key={movie.id} className="movie-card">
                            <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title}></img>
                            <h2>{movie.title}</h2>
                            <p>{movie.overview}</p>
                        </div>
                    ))}
                </div>
            }
        </div>
    )
}