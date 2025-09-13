import React from "react";
import "../assets/css/nora.css";

export default function Nora() {
  return React.createElement("div", {
    className: "page",
    dangerouslySetInnerHTML: {
      __html: `
<div class="text">
  <h1 class="naslov">Apartman Nora</h1>

  <p class="tekst">
    Apartman Nora nalazi se u mirnom dijelu Baške s besplatnim parkingom ispred objekta. 
    Prostor je ugodan i uredan, s potpuno opremljenom kuhinjom, klimatizacijom i Wi-Fi-em, idealan za bezbrižan boravak nakon dana provedenog na suncu. 
    U blizini su šetnica, trgovine i restorani, pa sve što vam treba imate na dohvat ruke. 
  </p>

  <img class="kuca"  src="/assets/img/dnevnanora.jpg"  alt="Dnevni boravak - Nora">
  <img class="plaza" src="/assets/img/spavacanora.jpg" alt="Spavaća soba - Nora">

  <div class="galerija">
    <img src="/assets/img/norakuhinja.jpg"    alt="Kuhinja">
    <img src="/assets/img/kupaonicanora.jpg"  alt="Kupaonica">
    <img src="/assets/img/terasanora.jpg"     alt="Balkon">
    <img src="/assets/img/bazennora.jpg"      alt="Bazen i dvorište">
  </div>

  <p class="tekst">
    Apartman Nora uređen je tako da udobno primi 2–4 osobe (idealno za par ili malu obitelj). 
    Središnji dio čini dnevni boravak s udobnom sofom (na razvlačenje), Smart TV-om i stolom za blagovanje, povezan s potpuno opremljenom kuhinjom: hladnjak sa zamrzivačem, ploča za kuhanje, pećnica/mikrovalna, kuhalo za vodu, aparat za kavu, posuđe i pribor za kuhanje, kao i osnovni začini. 
    Spavaća soba je mirna i prozračna, s kvalitetnim madracem, pamučnom posteljinom i zavjesama za zamračenje; u ormaru je dovoljno prostora za odjeću i prtljagu.
    <br><br>
    Kupaonica je čista i funkcionalna, s tušem, sušilom za kosu, setom ručnika i osnovnim toaletnim potrepštinama.
    <br><br>
    U dvorištu se nalazi terasa savršena za večernje opuštanje, s pogledom na vrt i bazen koji je na raspolaganju samo vama.
  </p>
</div>
      `.trim()
    }
  });
}
