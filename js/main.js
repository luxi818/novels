"use strict";
const faqButton = document.querySelector('.expand');
const faqItems = [...document.querySelectorAll('.faq details')];
function syncButton() {
  const allOpen = faqItems.every(item => item.open);
  faqButton.textContent = allOpen ? '收起全部问答' : '展开全部问答';
  faqButton.setAttribute('aria-expanded',String(allOpen));
}
if (faqButton && faqItems.length) {
  faqButton.hidden = false;
  faqButton.addEventListener('click',() => {
    const next = !faqItems.every(item => item.open);
    faqItems.forEach(item => {item.open = next;});
    syncButton();
  });
  faqItems.forEach(item => item.addEventListener('toggle',syncButton));
}
