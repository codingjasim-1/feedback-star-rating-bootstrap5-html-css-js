document.addEventListener("DOMContentLoaded", function () {
  const ratingStars = document.querySelectorAll(".star-rating i");
  let selectedRating = 0;

  ratingStars.forEach(star => {
      star.addEventListener("click", function () {
          selectedRating = this.getAttribute("data-value");
          ratingStars.forEach(s => s.classList.remove("active"));
          for (let i = 0; i < selectedRating; i++) {
              ratingStars[i].classList.add("active");
          }
      });
  });

  document.getElementById("formFeedback").addEventListener("submit", function (e) {
      e.preventDefault();
      if (selectedRating === 0) {
          Swal.fire({
              icon: 'warning',
              title: 'Oops...',
              text: 'Please choose stars rating before submitting!',
          });
          return;
      }
      Swal.fire({
          icon: 'success',
          title: 'Thank You!',
          text: 'Your feedback has been successfully submitted.',
          confirmButtonColor: '#19707F'
      });
      this.reset();
      ratingStars.forEach(s => s.classList.remove("active"));
      selectedRating = 0;
  });
});