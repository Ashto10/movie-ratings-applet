import { buildElement } from "./helperFunctions.js";

export class Movie {
  constructor(movieData) {
    const { id, title, cover_url, votes } = movieData;

    this.id = id;
    this.title = title;
    this.cover_url = cover_url;
    this.votes = votes;
    this.voteState = "neutral";

    const {
      container,
      positiveVoteBtn,
      negativeVoteBtn,
      positiveScoreEl,
      negativeScoreEl,
    } = this.createMovieElement();

    this.container = container;
    this.positiveBtn = positiveVoteBtn;
    this.negativeBtn = negativeVoteBtn;
    this.positiveScoreEl = positiveScoreEl;
    this.negativeScoreEl = negativeScoreEl;
  }

  /**
   * Given the value of the clicked button, return what the end result would be
   *
   * @param {*} valueOfClickedBtn
   * @returns
   */
  getVoteAction(valueOfClickedBtn) {
    let action;

    if (this.voteState === "neutral")
      // Toggling on
      action = "add";
    else {
      if (this.voteState === valueOfClickedBtn) {
        // Toggling off
        action = "remove";
      } else {
        // Selecting new button entirely
        action = "flip";
      }
    }

    return action;
  }

  /**
   * Given the value of the clicked button, update vote button states
   *
   * @param {*} valueOfClickedBtn
   * @param {*} action
   */
  updateVoteState(valueOfClickedBtn, action) {
    this.voteState = "neutral";

    if (action !== "remove") {
      if (valueOfClickedBtn === "positive") this.voteState = "positive";
      else this.voteState = "negative";
    }

    this.positiveBtn.dataset.selected = this.voteState === "positive";
    this.negativeBtn.dataset.selected = this.voteState === "negative";
  }

  /**
   * Update the instance's vote values
   *
   * @param {object} votes
   */
  updateVoteCounts(votes) {
    this.votes = votes;
    this.positiveScoreEl.innerHTML = this.votes.positive;
    this.negativeScoreEl.innerHTML = this.votes.negative;
  }

  /**
   * Create the movie's representative HTML elemet
   *
   * @returns {HTMLElement}
   */
  createMovieElement() {
    // Cover Image
    const coverImageWrapper = buildElement("div", "movie__cover-image-wrapper");
    const coverImage = buildElement("img", "movie__cover-image", {
      attributes: { src: this.cover_url, alt: "", "aria-role": "decorative" },
    });

    coverImageWrapper.appendChild(coverImage);

    // Title
    const titleElement = buildElement("div", "movie__title", {
      innerHTML: this.title,
    });

    // Positive vote elements
    const positiveVotesContainer = buildElement(
      "div",
      "vote__thumbs-up-wrapper"
    );
    const positiveVoteBtn = buildElement(
      "button",
      "vote__btn vote__btn-positive",
      {
        dataset: { voteDirection: "positive", selected: false },
        attributes: {
          "aria-label": `I like this video along with ${this.votes.positive} other people!`,
        },
      }
    );
    const thumbsUpIcon = buildElement(
      "i",
      "fa-solid fa-thumbs-up vote__btn-icon"
    );

    const positiveScoreEl = buildElement("span", "vote__positive-score", {
      innerHTML: this.votes.positive,
      attributes: {
        "aria-live": "polite",
      },
    });
    const positiveScoreLabel = buildElement("span", "vote__btn-label sr-only", {
      innerHTML: " positive votes",
    });

    positiveVoteBtn.appendChild(thumbsUpIcon);
    positiveVoteBtn.appendChild(positiveScoreEl);
    positiveVoteBtn.appendChild(positiveScoreLabel);

    positiveVotesContainer.appendChild(positiveVoteBtn);

    // Negative vote elements
    const negativeVotesContainer = buildElement(
      "div",
      "vote__thumbs-down-wrapper"
    );
    const negativeVoteBtn = buildElement(
      "button",
      "vote__btn vote__btn-negative",
      {
        dataset: { voteDirection: "negative", selected: false },
        attributes: {
          "aria-label": `I dislike this video along with ${this.votes.negative} other people!`,
        },
      }
    );
    const thumbsDownIcon = buildElement(
      "i",
      "fa-solid fa-thumbs-down vote__btn-icon"
    );

    const negativeScoreEl = buildElement("span", "vote__negative-score", {
      innerHTML: this.votes.negative,
      attributes: {
        "aria-live": "polite",
      },
    });
    const negativeScoreLabel = buildElement("span", "vote__btn-label sr-only", {
      innerHTML: " negative votes",
    });

    negativeVoteBtn.appendChild(thumbsDownIcon);
    negativeVoteBtn.appendChild(negativeScoreEl);
    negativeVoteBtn.appendChild(negativeScoreLabel);

    negativeVotesContainer.appendChild(negativeVoteBtn);

    // Container for all voting elements
    const votesContainer = buildElement("div", "vote-container");
    votesContainer.appendChild(positiveVotesContainer);
    votesContainer.appendChild(negativeVotesContainer);

    // Container for title, votes container
    const detailsWrapper = buildElement("div", "movie__details-wrapper");
    const detailsContainer = buildElement("div", "movie__details-container");
    detailsContainer.appendChild(titleElement);
    detailsContainer.appendChild(votesContainer);
    detailsWrapper.appendChild(detailsContainer);

    // Overall container
    const movieContainer = buildElement("li", "movie", {
      dataset: { id: this.id },
    });

    movieContainer.appendChild(coverImageWrapper);
    movieContainer.appendChild(detailsWrapper);

    return {
      container: movieContainer,
      positiveVoteBtn: positiveVoteBtn,
      negativeVoteBtn: negativeVoteBtn,
      positiveScoreEl: positiveScoreEl,
      negativeScoreEl: negativeScoreEl,
    };
  }
}
