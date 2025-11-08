document.addEventListener("DOMContentLoaded", () => {
  const logos = document.querySelectorAll(".team-logo");

  logos.forEach(logo => {
    logo.addEventListener("click", () => {
      alert(`${logo.alt}을(를) 좋아하시네요! ⚾`);
    });
  });
});