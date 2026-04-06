const buttons = document.querySelectorAll('.ripple');

buttons.forEach(button => {
  button.addEventListener('click', function(e) {
    const circle = document.createElement('span');
    circle.classList.add('circle');

    const x = e.clientX - e.target.offsetLeft;
    const y = e.clientY - e.target.offsetTop;

    circle.style.left = x + 'px';
    circle.style.top = y + 'px';

    this.appendChild(circle);

    setTimeout(() => circle.remove(), 500);
  });
});