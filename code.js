// Select all rating options and the submit button
const ratingOptions = document.querySelectorAll('.one');
const submitBtn = document.querySelector('.submit-btn');
const container = document.querySelector('.container');

let selectedRating = null;

ratingOptions.forEach(option => {
  option.addEventListener('click', () => {
    // Remove .selected from all
    ratingOptions.forEach(btn => btn.classList.remove('selected'));
    // Add .selected to the clicked one
    option.classList.add('selected');
    selectedRating = option.textContent;
  });
});

submitBtn.addEventListener('click', () => {
  if (selectedRating) {
    container.innerHTML = `
      <div style="text-align: center; padding: 30px;">
        <img src="images/illustration-thank-you.svg" alt="Thank You" style="margin-bottom: 20px;">
        <p style="color: hsl(25, 97%, 53%); background: hsl(210, 19%, 24%); display: inline-block; padding: 5px 15px; border-radius: 20px; font-size: 14px;">
          You selected ${selectedRating} out of 5
        </p>
        <h2 style="color: white; margin: 20px 0 10px;">Thank you!</h2>
        <p style="color: hsl(217, 12%, 63%); font-size: 15px;">
          We appreciate you taking the time to give a rating. If you ever need more support, don’t hesitate to get in touch!
        </p>
      </div>
    `;
  } else {
    alert("Please select a rating before submitting.");
  }
});

