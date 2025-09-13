import React from "react";
import "../assets/css/aurora.css";

export default function Aurora() {
  return React.createElement("div", {
    className: "page",
    dangerouslySetInnerHTML: {
      __html: `
<div class="text">
  <h1 class="naslov">Apartman Aurora</h1>

  <p class="tekst">
    Smješten u mirnom dijelu Baške, Apartman Aurora nudi ugodan i uredan prostor za bezbrižan odmor. 
    Plaža je udaljena oko 700 m (otprilike 10 minuta hoda), a u blizini su šetnica, restorani i trgovine. Gosti imaju na raspolaganju besplatan parking te sve što je potrebno za opuštanje nakon dana provedenog na moru ili stazama iznad Baške.
  </p>

  <img class="kuca"  src="/assets/img/dnevnasoba.jpg"  alt="Dnevni boravak - Aurora">
  <img class="plaza" src="/assets/img/spavacasoba.jpg" alt="Spavaća soba - Aurora">

  <div class="galerija">
    <img src="/assets/img/kuhinjaaurora.jpg" alt="Kuhinja">
    <img src="/assets/img/kupaonica.jpg"      alt="Kupaonica">
    <img src="/assets/img/terasaaurora.jpg"   alt="Balkon">
    <img src="/assets/img/bazenaurora.jpg"    alt="Bazen i dvorište">
  </div>

  <p class="tekst">
    Prostran i svijetao dnevni boravak idealan je za druženje i odmor. Uređen je jednostavno i funkcionalno, s dovoljno mjesta za sjedenje.
    <br><br>
    Udobna spavaća soba pruža mirnu atmosferu za kvalitetan san. Posteljina i osnovna oprema osigurani su za ugodan boravak.
    <br><br>
    Potpuno opremljena kuhinja omogućuje pripremu obroka kod kuće. Na raspolaganju su osnovni kuhinjski aparati i posuđe.
    <br><br>
    Čista i funkcionalna kupaonica s osnovnim toaletnim potrepštinama.
    <br><br>
    Vanjski prostor/terasa odličan je za jutarnju kavu ili večernje opuštanje nakon plaže.
    <br><br>
    Ako preferirate opuštanje „kod kuće“, dvorište s bazenom pruža dodatni komfor i privatnost između odlazaka na plažu.
    <br><br>
    Do plaže se stiže za oko 10 min laganog hoda; u blizini su kafići, restorani, trgovine i šetnica uz more. Baška nudi dugu šljunčanu plažu, kristalno more te mnoštvo biciklističkih i planinarskih staza za aktivniji odmor.
  </p>
</div>
      `.trim()
    }
  });
}
