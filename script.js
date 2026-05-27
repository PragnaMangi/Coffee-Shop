// Simple animation on scroll

const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {

  cards.forEach((card) => {

    const top = card.getBoundingClientRect().top;

    if(top < window.innerHeight - 100){
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }

  });

});

// Button click demo

const buttons = document.querySelectorAll(".btn-small");

buttons.forEach((button) => {

  button.addEventListener("click", () => {

    alert("Coffee Added Successfully!");

  });

});
// CONTACT FORM SUCCESS MESSAGE

const contactForm =
document.getElementById("contactForm");

if(contactForm){

  contactForm.addEventListener(
    "submit",
    function(e){

      e.preventDefault();

      const success =
      document.getElementById(
        "messageSuccess"
      );

      success.style.display = "block";

      success.scrollIntoView({
        behavior:"smooth"
      });

      // Reset Form

      contactForm.reset();

    }
  );

}
// NEWSLETTER SUBSCRIBE

const newsletterForm =
document.getElementById(
  "newsletterForm"
);

if(newsletterForm){

  newsletterForm.addEventListener(
    "submit",
    function(e){

      e.preventDefault();

      const success =
      document.getElementById(
        "subscribeSuccess"
      );

      success.style.display = "block";

      success.scrollIntoView({
        behavior:"smooth"
      });

      // Reset Form

      newsletterForm.reset();

    }
  );

}