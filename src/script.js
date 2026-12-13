"use strict";

import { getMovies, updateVote } from "/imports/ajax.js";
import { Movie } from "/imports/movie.js";

const APPLICATION = (function () {
  let state = {
    movies: [],
  };

  return {
    /**
     * Create movie objects and store them into local state
     */
    initialize: async function () {
      await getMovies().then((data) => {
        data.movies.forEach((movie) => {
          state.movies.push(new Movie(movie));
        });
      });

      const fragment = document.createDocumentFragment();
      state.movies.forEach((movie) => fragment.appendChild(movie.container));
      document.getElementById("movies-wrapper").appendChild(fragment);
    },

    /**
     * Using passed button element, determine which movie object it belongs to and update it
     *
     * @param {HTMLElement} voteBtn - the vote button that was clicked
     */
    vote: async function (voteBtn) {
      // Find movie object that the button belongs to
      const movieID = voteBtn.closest(".movie").dataset.id;
      const movieIndex = state.movies.findIndex((el) => el.id == movieID);
      const movie = state.movies[movieIndex];

      // Determine what the button press is doing (add vote vs changing it)
      const { voteDirection } = voteBtn.dataset;
      const action = movie.getVoteAction(voteDirection);

      await updateVote({
        moviesState: JSON.stringify(state.movies), // only for simulation, see update_movie.php
        id: movieID,
        targetVote: voteDirection,
        action,
      }).then((data) => {
        movie.updateVoteState(voteDirection, action);
        movie.updateVoteCounts(data.updated_votes);
      });
    },
  };
})();

document.addEventListener("DOMContentLoaded", function () {
  // Initial load
  APPLICATION.initialize();

  // Opting to delegate vote button clicking to main container instead
  // of individually attaching an eventlistener to each generated button
  document.getElementById("movies-wrapper").addEventListener("click", (ev) => {
    const voteBtn = ev.target.closest(".vote__btn");
    if (voteBtn !== null) return APPLICATION.vote(voteBtn);
  });
});
