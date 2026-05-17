const menubt = document.getElementById('menu-bt');
const Lbt = document.getElementById('L-bt');
let ConClick = 0;
const CM = document.getElementById('CM');
const CO = document.getElementById('CO');
const PG = document.getElementById('PG');
const BT = document.querySelectorAll('.BT');
const Form = document.querySelectorAll('.F');

for (let i = 0; i < BT.length; i++ ) {
    BT[i].onclick = function () {

        for (let j = 0; j < BT.length; j++) {
          BT[j].classList.remove("active");
            Form[j].classList.remove("active");
        }

        Form[i].classList.add("active");
        BT[i].classList.add("active");
    }

  }
menubt.addEventListener('click', function () {
    Lbt.classList.add('active');
    ConClick++
    if(ConClick >= 2){
        Lbt.classList.remove('active');
        ConClick = 0;
    };
});

document.addEventListener("click", function (e) {
  if (!menubt.contains(e.target) && !Lbt.contains(e.target)) {
    Lbt.classList.remove('active');
  }
});
CM.addEventListener("click", function () {
    window.location.href = 'agendarMD.html';
  });
  CO.addEventListener("click", function () {
    window.location.href = 'agendarOD.html';
  });
  PG.addEventListener("click", function () {
    window.location.href = 'Pedir-Guia.html';
  });
  IN.addEventListener("click", function () {
    window.location.href = 'index.html';
  });