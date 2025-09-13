import "../assets/css/index.css";
import React from "react";

export default function Home() {
  return React.createElement("div", {
    className: "page",
    dangerouslySetInnerHTML: {
      __html: `
<div class="text">
  <h1 class="naslov">Dobrodošli u Apartmane Aurora & Nora</h1>

  <img class="kuca" src="/assets/img/kuca1.jpg" alt="">
  <img class="plaza" src="/assets/img/plaza.jpg" alt="">

  <p class="tekst">
Dobrodošli u našu mirnu oazu na otoku Krku!
Apartmani Aurora i Nora nalaze se u prekrasnoj Baškoj, svega 700 metara od plaže – što je otprilike 10 minuta laganog hoda. Smješteni su u mirnom dijelu mjesta, idealnom za opuštanje, a istovremeno dovoljno blizu da možete uživati u svim sadržajima koje Baška nudi.

Na raspolaganju vam je besplatan parking ispred objekta. U neposrednoj blizini pronaći ćete restorane, kafiće, trgovine te šetnicu uz more koja vodi kroz centar mjesta. Baška je poznata po svojoj 2 km dugoj plaži, kristalno čistom moru, biciklističkim i planinarskim stazama, te bogatoj kulturnoj baštini.

U našim apartmanima želimo da se osjećate kao kod kuće – mirno, ugodno i opušteno, s daškom mediteranskog ugođaja koji će vaš odmor učiniti posebnim.
  </p>

  <img class="kucanora" src="/assets/img/kucanora.jpg" alt="">
  <img class="bazen"    src="/assets/img/bazen.jpg" alt="">
</div>
      `.trim()
    }
  });
}
