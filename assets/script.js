// here we state global variables

const articles = Array.from(document.getElementsByClassName("carouselArt"));
const btnLeft = document.getElementById("carouselBtnLeft");
const btnRight = document.getElementById("carouselBtnRight");

if (articles.length && btnLeft && btnRight) {
  let activeIndex = articles.findIndex((article) => article.classList.contains("inFocusArt"));
  if (activeIndex < 0) activeIndex = 0;

  const showArticle = (index) => {
    activeIndex = Math.max(0, Math.min(index, articles.length - 1));

    articles.forEach((article, articleIndex) => {
      const isActive = articleIndex === activeIndex;
      article.classList.toggle("inFocusArt", isActive);
      article.classList.toggle("outOfFocusArt", !isActive);
    });

    btnLeft.disabled = activeIndex === 0;
    btnRight.disabled = activeIndex === articles.length - 1;
    btnLeft.classList.toggle("btnDisabled", btnLeft.disabled);
    btnRight.classList.toggle("btnDisabled", btnRight.disabled);
  };

  btnLeft.addEventListener("click", () => showArticle(activeIndex - 1));
  btnRight.addEventListener("click", () => showArticle(activeIndex + 1));
  showArticle(activeIndex);
}
