const express = require("express");
const router = express.Router();
const movieController = require("../controllers/movie.controller");
const upload = require("../middlewares/upload");

router.post("/", upload.array("images", 5), movieController.createMovie);
router.get("/", movieController.getMovies);
router.get("/:id", movieController.getMovieById);
router.put("/:id", upload.array("images", 5), movieController.updateMovie);
router.delete("/:id", movieController.deleteMovie);

module.exports = router;
