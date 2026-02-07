import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, Link, useNavigate } from 'react-router-dom'

const MovieDetail = () => {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetchMovie()
  }, [id])

  const fetchMovie = async () => {
    try {
      const response = await axios.get(`http://localhost:3000/api/movies/${id}`)
      setMovie(response.data)
    } catch (error) {
      console.error('Error fetching movie:', error)
    }
  }

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      try {
        await axios.delete(`http://localhost:3000/api/movies/${id}`)
        navigate('/')
      } catch (error) {
        alert('Failed to delete movie')
      }
    }
  }

  if (!movie) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '300px' }}>
        <div className="spinner-border text-light" role="status"></div>
      </div>
    )
  }

  return (
    <div className="container my-5 text-light">
      <Link to="/" className="btn btn-link text-secondary mb-4">
        ← Back to Movies
      </Link>

      <div className="card bg-dark text-light shadow-lg mb-5">
        <div className="row g-0">
          <div className="col-md-4 col-lg-3">
            {movie.images && movie.images.length > 0 ? (
              <img
                src={`http://localhost:3000/${movie.images[0].replace(/\\/g, '/')}`}
                alt={movie.title}
                className="img-fluid h-100 w-100 object-fit-cover"
              />
            ) : (
              <div className="d-flex justify-content-center align-items-center bg-secondary text-dark" style={{ height: '400px' }}>
                No Image
              </div>
            )}
          </div>

          <div className="col-md-8 col-lg-9 p-4 d-flex flex-column justify-content-between">
            <div>
              <div className="d-flex justify-content-between align-items-start">
                <h1 className="fw-bold">{movie.title}</h1>
                <span className="badge bg-warning text-dark fs-6">
                  ★ {movie.rating}/10
                </span>
              </div>

              <p className="text-secondary fs-5">
                Released:{' '}
                {new Date(movie.releaseDate).toLocaleDateString(undefined, {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>

              <h4 className="mt-4">Overview</h4>
              <p className="fs-5">{movie.description}</p>
            </div>

            <div className="d-flex gap-3 pt-4 border-top border-secondary mt-4">
              <Link
                to={`/edit/${id}`}
                className="btn btn-primary d-flex align-items-center gap-2"
              >
                Edit Movie
              </Link>

              <button
                onClick={handleDelete}
                className="btn btn-outline-danger d-flex align-items-center gap-2"
              >
                Delete Movie
              </button>
            </div>
          </div>
        </div>
      </div>

      {movie.images && movie.images.length > 1 && (
        <div className="mt-5">
          <h3 className="border-start border-danger border-4 ps-3 mb-4">
            Gallery
          </h3>

          <div className="row g-3">
            {movie.images.slice(1).map((image, index) => (
              <div key={index} className="col-6 col-md-4 col-lg-3">
                <div className="card overflow-hidden shadow-sm">
                  <img
                    src={`http://localhost:3000/${image.replace(/\\/g, '/')}`}
                    alt={`${movie.title} scene ${index + 1}`}
                    className="img-fluid"
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default MovieDetail
