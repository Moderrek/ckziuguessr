<script setup>
import Header from "@/components/Header.vue";
import CKZiUFrontImage from "@/assets/ckziufront.webp";
</script>

<template>
  <Header/>
  <section class="max-w-3xl mx-auto px-6 py-12 text-gray-800">
    <h1 class="text-4xl font-bold text-blue-600 text-center mb-2">O CKZiU</h1>
    <h3 class="text-sm font-semibold text-gray-500 text-center mb-4">Szkoła roku 2023 z pasją do nauki i
      technologii</h3>
    <p class="text-lg mb-4">
      Centrum Kształcenia Zawodowego i Ustawicznego w Łodzi to nowoczesna placówka edukacyjna, która od lat kształci
      młodzież i dorosłych w wielu zawodach technicznych i usługowych. W skład CKZiU wchodzi między innymi Technikum nr 19,
      które oferuje atrakcyjne kierunki kształcenia, takie jak informatyka, logistyka, analityk, czy weterynarz.
      Technikum to doskonała opcja dla uczniów chcących zdobyć zarówno solidną wiedzę teoretyczną, jak i praktyczne
      umiejętności, które pozwolą im na łatwe wejście na rynek pracy lub kontynuację nauki na uczelniach wyższych.
    </p>

    <figure class="my-8 max-w-xl mx-auto">
      <img
          :src="CKZiUFrontImage"
          alt="Budynek CKZiU"
          class="w-full rounded-xl shadow-md border border-gray-200 hover:scale-105 transition duration-300"
          loading="lazy"
      />
      <figcaption class="text-sm text-gray-500 text-right mt-2">
        Źródło:
        <a
            href="https://cez.lodz.pl/wp-content/uploads/2023/02/lato1.jpg"
            target="_blank"
            rel="noopener noreferrer"
            class="underline hover:text-blue-600"
        >
          cez.lodz.pl
        </a>
      </figcaption>
    </figure>

    <p class="text-lg mt-2">
      Nasze CKZiU to nie tylko miejsce nauki, ale i przestrzeń do rozwijania pasji – również informatycznych! To właśnie
      z tej pasji powstała gra <strong>CKZiU Guessr</strong>, w której możesz zgadywać lokalizacje na terenie szkoły.
    </p>
    <p class="text-lg mt-2">
      Celem tej gry było stworzenie ciekawego sposobu na poznanie naszej szkoły – zarówno dla uczniów, jak i gości z
      zewnątrz. Wszystkie lokalizacje są prawdziwe i pochodzą z terenu CKZiU.
    </p>

    <h4 class="text-xl mt-8 font-semibold">Lokalizacja</h4>
    <p class="text-lg mt-2">Centrum Kształcenia Zawodowego i Ustawicznego znajduje się w Łodzi przy ulicy Żeromskiego
      115. Nasza szkoła jest
      łatwo dostępna komunikacją miejską.</p>
    <h4 class="text-xl mt-8 font-semibold">Kontakt do szkoły i więcej informacji</h4>
    <p class="mt-2">
      Oficjalna strona szkoły:
      <a
          href="https://cez.lodz.pl/"
          target="_blank"
          class="text-blue-500 underline hover:text-blue-700"
      >
        https://cez.lodz.pl/
      </a>
    </p>
    <p>
      Adres: Łódź, ul. Żeromskiego 115<br>
      Telefon technikum: <a href="tel:+426377278" class="text-blue-500 underline hover:text-blue-700">42 637 72
      78</a><br>
      Telefon CKU: <a href="tel:+426849195" class="text-blue-500 underline hover:text-blue-700">42 68 49 195</a><br>
      E-mail: <a href="mailto:sekretariat@cez.lodz.pl" class="text-blue-500 underline hover:text-blue-700">sekretariat@cez.lodz.pl</a>
    </p>

    <RouterLink
        to="/gra"
        class="inline-block bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition mt-8"
    >
      Zagraj teraz w CKZiUGuessR!
    </RouterLink>
  </section>
</template>
