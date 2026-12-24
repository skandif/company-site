/* 목록에서 고른 항목 하나만 표시. 주소의 #이름과 뒤로 가기도 그대로 동작 */
(function () {
  const links = [...document.querySelectorAll(".sol-nav a")], panels = document.querySelector(".sol-panels");
  function show() {
    const cur = links.find((a) => a.hash === location.hash) || links[0];
    links.forEach((a) => {
      a.setAttribute("aria-current", a === cur);
      document.querySelector(a.hash).classList.toggle("on", a === cur);
    });
  }
  links.forEach((a) => a.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    if (a.hash !== location.hash) history.pushState(null, "", a.hash);
    show();
    const top = document.querySelector(a.hash).getBoundingClientRect().top;
    if (top < 72 || top > innerHeight * 0.75) document.querySelector(a.hash).scrollIntoView();
  }));
  addEventListener("popstate", show);
  panels.classList.add("solo");
  show();
})();
