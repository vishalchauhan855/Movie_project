import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate, useParams, Link } from 'react-router-dom'

const MovieForm = () => {
  const { id } = useParams()
  const isEditMode = Boolean(id)

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    releaseDate: '',
    rating: '',
  })
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  useEffect(() => {
    if (isEditMode) {
      loadMovie()
    }
  }, [id])

  const loadMovie = async () => {
    const res = await axios.get(`http://localhost:3000/api/movies/${id}`)
    const movie = res.data
    setFormData({
      title: movie.title,
      description: movie.description,
      releaseDate: movie.releaseDate
        ? new Date(movie.releaseDate).toISOString().split('T')[0]
        : '',
      rating: movie.rating,
    })
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleFileChange = (e) => {
    setImages(e.target.files)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    const data = new FormData()
    Object.entries(formData).forEach(([key, value]) =>
      data.append(key, value)
    )

    for (let i = 0; i < images.length; i++) {
      data.append('images', images[i])
    }

    try {
      if (isEditMode) {
        await axios.put(`http://localhost:3000/api/movies/${id}`, data)
      } else {
        await axios.post('http://localhost:3000/api/movies', data)
      }
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container my-5" data-bs-theme="dark">
      <Link to="/" className="btn btn-outline-secondary mb-4">
        ← Back
      </Link>

      <div className="card bg-dark text-white shadow-lg border-0 rounded-4">
        <div className="card-header bg-black text-center border-0 py-3 rounded-top-4">
          <h3 className="mb-0 fw-bold">
            {isEditMode ? 'Edit Movie' : 'Add Movie'}
          </h3>
        </div>

        <div className="card-body p-4 p-md-5">
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="form-label">Movie Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="form-control bg-dark text-white border-secondary"
                placeholder="Enter movie title"
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className="form-control bg-dark text-white border-secondary"
                placeholder="Enter description"
                required
              />
            </div>

            <div className="row g-4 mb-4">
              <div className="col-md-6">
                <label className="form-label">Release Date</label>
                <input
                  type="date"
                  name="releaseDate"
                  value={formData.releaseDate}
                  onChange={handleChange}
                  className="form-control bg-dark text-white border-secondary"
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Rating</label>
                <input
                  type="number"
                  name="rating"
                  min="0"
                  max="10"
                  step="0.1"
                  value={formData.rating}
                  onChange={handleChange}
                  className="form-control bg-dark text-white border-secondary"
                  placeholder="0 - 10"
                  required
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label">
                Images {isEditMode && <span className="text-secondary">(optional)</span>}
              </label>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileChange}
                className="form-control bg-dark text-white border-secondary"
              />
              {images.length > 0 && (
                <div className="text-success mt-2 small">
                  {images.length} file(s) selected
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`btn btn-lg w-100 ${
                loading ? 'btn-secondary' : 'btn-primary'
              }`}
            >
              {loading ? 'Processing...' : isEditMode ? 'Update Movie' : 'Add Movie'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default MovieForm
