import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const MovieList = () => {
  const [movies, setMovies] = useState([])

  useEffect(() => {
    fetchMovies()
  }, [])

  const fetchMovies = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/movies')
      setMovies(response.data)
    } catch (error) {
      console.error('Error fetching movies:', error)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      try {
        await axios.delete(`http://localhost:3000/api/movies/${id}`)
        fetchMovies()
      } catch (error) {
        console.error('Error deleting movie:', error)
      }
    }
  }

  return (
    <div className="container my-5 text-light">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Featured Movies</h2>
        <Link to="/add" className="btn btn-primary">
          + Add Movie
        </Link>
      </div>

      <div className="row g-4">
        {movies.map((movie) => (
          <div key={movie._id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card bg-dark text-light h-100 shadow-sm">
              <div style={{ aspectRatio: '2 / 3', overflow: 'hidden' }}>
                {movie.images && movie.images.length > 0 ? (
                  <img
                    src={`http://localhost:3000/${movie.images[0].replace(/\\/g, '/')}`}
                    alt={movie.title}
                    className="card-img-top h-100 w-100"
                    style={{ objectFit: 'cover' }}
                  />
                ) : (
                  <div className="d-flex justify-content-center align-items-center bg-secondary h-100">
                    No Image
                  </div>
                )}
              </div>

              <div className="position-absolute top-0 end-0 m-2 badge bg-warning text-dark">
                ★ {movie.rating}/10
              </div>

              <div className="card-body d-flex flex-column">
                <h5 className="card-title text-truncate">{movie.title}</h5>
                <p className="card-text text-secondary mb-3">
                  {new Date(movie.releaseDate).getFullYear()} •{' '}
                  {new Date(movie.releaseDate).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>

                <div className="mt-auto d-flex gap-2">
                  <Link
                    to={`/movie/${movie._id}`}
                    className="btn btn-outline-light btn-sm flex-fill"
                  >
                    View
                  </Link>
                  <Link
                    to={`/edit/${movie._id}`}
                    className="btn btn-outline-primary btn-sm flex-fill"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(movie._id)}
                    className="btn btn-outline-danger btn-sm"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MovieList
