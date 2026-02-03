import View from './View.js';

import icons from 'url:../../img/icons.svg';
import fracty from 'fracty';

class RecipeView extends View {
  _parentElement = document.querySelector('.recipe');
  _errorMessage = 'We could not find that recipe. Please try another one!';
  _message = '';

  addHandlerRender(handler) {
    ['hashchange', 'load'].forEach(ev => window.addEventListener(ev, handler));
  }

  addHandlerUpdateServings(handler) {
    this._parentElement.addEventListener('click', function (e) {
      const btn = e.target.closest('.btn--update-servings');
      if (!btn) return;
      const { updateTo } = btn.dataset;
      if (+updateTo > 0) handler(+updateTo);
    });
  }

  addHandlerAddBookmark(handler) {
    this._parentElement.addEventListener('click', function (e) {
      const btn = e.target.closest('.btn--bookmark');
      if (!btn) return;
      handler();
    });
  }
  addHandlerRating(handler) {
    // Handle click on stars
    this._parentElement.addEventListener('click', function (e) {
      const star = e.target.closest('.star');
      if (!star) return;

      const rating = +star.dataset.star;
      handler(rating); // call controller to save rating
    });

    // Handle hover effect
    const starsHover = () => {
      const stars = this._parentElement.querySelectorAll('.star');
      if (!stars) return;

      stars.forEach(star => {
        star.addEventListener('mouseover', function () {
          const val = +star.dataset.star;
          star.parentElement.querySelectorAll('.star').forEach(s => {
            s.classList.toggle('hover', +s.dataset.star <= val);
          });
        });

        star.addEventListener('mouseout', function () {
          star.parentElement
            .querySelectorAll('.star')
            .forEach(s => s.classList.remove('hover'));
        });
      });
    };

    // Call after recipe markup is rendered
    setTimeout(starsHover, 0);
  }

  addHandlerIngredientCheck(handler) {
    this._parentElement.addEventListener('change', function (e) {
      const checkbox = e.target.closest('.ingredient__check');
      if (!checkbox) return;

      handler(checkbox.id, checkbox.checked);
    });
  }

  _generateMarkup() {
    return `
      <figure class="recipe__fig">
        <img src="${this._data.image}" alt="${
          this._data.title
        }" class="recipe__img" />
        <h1 class="recipe__title">
          <span>${this._data.title}</span>
        </h1>
      </figure>

      <div class="recipe__details">
        <div class="recipe__info">
          <svg class="recipe__info-icon">
            <use href="${icons}#icon-clock"></use>
          </svg>
          <span class="recipe__info-data recipe__info-data--minutes">${
            this._data.cookingTime
          }</span>
          <span class="recipe__info-text">minutes</span>
        </div>
        <div class="recipe__info">
          <svg class="recipe__info-icon">
            <use href="${icons}#icon-users"></use>
          </svg>
          <span class="recipe__info-data recipe__info-data--people">${
            this._data.servings
          }</span>
          <span class="recipe__info-text">servings</span>

          <div class="recipe__info-buttons">
            <button class="btn--tiny btn--update-servings" data-update-to="${
              this._data.servings - 1
            }">
              <svg>
                <use href="${icons}#icon-minus-circle"></use>
              </svg>
            </button>
            <button class="btn--tiny btn--update-servings" data-update-to="${
              this._data.servings + 1
            }">
              <svg>
                <use href="${icons}#icon-plus-circle"></use>
              </svg>
            </button>
          </div>
        </div>

        <div class="recipe__user-generated ${this._data.key ? '' : 'hidden'}">
          <svg>
            <use href="${icons}#icon-user"></use>
          </svg>
        </div>
        <button class="btn--round btn--bookmark">
          <svg class="">
            <use href="${icons}#icon-bookmark${
              this._data.bookmarked ? '-fill' : ''
            }"></use>
          </svg>
        </button>
      </div>

      <div class="recipe__ingredients">
        <h2 class="heading--2">Recipe ingredients</h2>
        <ul class="recipe__ingredient-list">
          ${this._data.ingredients.map(this._generateMarkupIngredient).join('')}
      </div>
      

      <div class="recipe__directions">
        <h2 class="heading--2">How to cook it</h2>
        <p class="recipe__directions-text">
          This recipe was carefully designed and tested by
          <span class="recipe__publisher">${
            this._data.publisher
          }</span>. Please check out
          directions at their website.
        </p>
        <a
          class="btn--small recipe__btn"
          href="${this._data.sourceUrl}"
          target="_blank"
        >
          <span>Directions</span>
          <svg class="search__icon">
            <use href="${icons}#icon-arrow-right"></use>
          </svg>
        </a>
      </div>
      <div class="recipe__rating">
        <span class="recipe__rating-text">Rate this recipe:</span>
        <div class="recipe__stars">
          ${[1, 2, 3, 4, 5]
            .map(
              star =>
                `<span class="star ${this._data.rating >= star ? 'selected' : ''}" data-star="${star}">&#9734;</span>`,
            )
            .join('')}
         </div>   
        <span class="recipe__rating-value">${this._data.rating ? this._data.rating + '/5' : 'Not rated'}</span>
        </div>
    `;
  }

  _generateMarkupIngredient(ing) {
    return `
    <li class="recipe__ingredient">
      <input type="checkbox" class="ingredient__check" id="ing-${ing.description}">
      <label for="ing-${ing.description}">
        <svg class="recipe__icon">
          <use href="${icons}#icon-check"></use>
        </svg>
        <div class="recipe__quantity">${ing.quantity ? fracty(ing.quantity).toString() : ''}</div>
        <div class="recipe__description">
          <span class="recipe__unit">${ing.unit}</span>
          ${ing.description}
        </div>
      </label>
    </li>
  `;
  }
}

export default new RecipeView();
