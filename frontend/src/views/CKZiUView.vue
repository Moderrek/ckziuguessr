<script setup>
/**
 * CKZiUView.vue
 * Information page about CKZiU school
 *
 * Features:
 * - School overview and history
 * - Photo of school building
 * - Information about programs offered
 * - Contact information
 * - Link to official school website
 */

import Header from "@/components/Header.vue"
import CKZiUFrontImage from "@/assets/ckziufront.webp"
</script>

<template>
    <!-- Navigation Header -->
    <Header />

    <!-- Main Content -->
    <section class="max-w-3xl mx-auto px-6 py-12 text-gray-800">
        <!-- Page Title -->
        <h1 class="text-4xl font-bold text-blue-600 text-center mb-2">
            O CKZiU
        </h1>
        <h3 class="text-sm font-semibold text-gray-500 text-center mb-4">
            Szkoła roku 2023 z pasją do nauki i technologii
        </h3>

        <!-- School Description -->
        <p class="text-lg mb-4">
            Centrum Kształcenia Zawodowego i Ustawicznego w Łodzi to nowoczesna placówka edukacyjna,
            która od lat kształci młodzież i dorosłych w wielu zawodach technicznych i usługowych.
            W skład CKZiU wchodzi między innymi Technikum nr 19, które oferuje atrakcyjne kierunki
            kształcenia, takie jak informatyka, logistyka, analityk, czy weterynarz.
        </p>
        <p class="text-lg mb-4">
            Technikum to doskonała opcja dla uczniów chcących zdobyć zarówno solidną wiedzę teoretyczną,
            jak i praktyczne umiejętności, które pozwolą im na łatwe wejście na rynek pracy lub
            kontynuację nauki na uczelniach wyższych.
        </p>

        <!-- School Building Photo -->
        <figure class="my-8 max-w-xl mx-auto">
            <img :src="CKZiUFrontImage" alt="Budynek Centrum Kształcenia Zawodowego i Ustawicznego w Łodzi"
                class="w-full rounded-xl shadow-md border border-gray-200 hover:scale-105 transition duration-300"
                loading="lazy" />
            <figcaption class="text-sm text-gray-500 text-right mt-2">
                Źródło:
                <a href="https://cez.lodz.pl/wp-content/uploads/2023/02/lato1.jpg" target="_blank"
                    rel="noopener noreferrer" class="text-blue-600 underline hover:text-blue-800 transition-colors">
                    cez.lodz.pl
                </a>
            </figcaption>
        </figure>

        <!-- Game Purpose Section -->
        <div class="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600 my-6">
            <p class="text-lg font-medium text-gray-800">
                Nasze CKZiU to nie tylko miejsce nauki, ale i przestrzeń do rozwijania pasji –
                również informatycznych! To właśnie z tej pasji powstała gra <strong>CKZiU Guessr</strong>,
                w której możesz zgadywać lokalizacje na terenie szkoły.
            </p>
            <p class="text-lg mt-3 text-gray-700">
                Celem tej gry było stworzenie ciekawego sposobu na poznanie naszej szkoły –
                zarówno dla uczniów, jak i gości z zewnątrz. Wszystkie lokalizacje są prawdziwe
                i pochodzą z terenu CKZiU.
            </p>
        </div>

        <!-- Location Section -->
        <section class="mt-8">
            <h2 class="text-2xl font-semibold text-gray-800 mb-4">
                Lokalizacja
            </h2>
            <p class="text-lg text-gray-700">
                Centrum Kształcenia Zawodowego i Ustawicznego znajduje się w Łodzi przy ulicy Żeromskiego 115.
                Nasza szkoła jest łatwo dostępna komunikacją miejską.
            </p>
        </section>

        <!-- Contact Section -->
        <section class="mt-8">
            <h2 class="text-2xl font-semibold text-gray-800 mb-4">
                Kontakt i więcej informacji
            </h2>

            <!-- Official Website -->
            <div class="mb-4">
                <p class="text-sm font-semibold text-gray-600 mb-1">Oficjalna strona szkoły:</p>
                <a href="https://cez.lodz.pl/" target="_blank" rel="noopener noreferrer"
                    class="text-blue-600 underline hover:text-blue-800 transition-colors">
                    https://cez.lodz.pl/
                </a>
            </div>

            <!-- Contact Information -->
            <div class="bg-gray-50 p-4 rounded-lg border border-gray-200 space-y-3">
                <p>
                    <span class="font-semibold text-gray-800">Adres:</span>
                    <br />
                    Łódź, ul. Żeromskiego 115
                </p>
                <p>
                    <span class="font-semibold text-gray-800">Telefon technikum:</span>
                    <br />
                    <a href="tel:+426377278" class="text-blue-600 underline hover:text-blue-800 transition-colors">
                        42 637 72 78
                    </a>
                </p>
                <p>
                    <span class="font-semibold text-gray-800">Telefon CKU:</span>
                    <br />
                    <a href="tel:+426849195" class="text-blue-600 underline hover:text-blue-800 transition-colors">
                        42 68 49 195
                    </a>
                </p>
                <p>
                    <span class="font-semibold text-gray-800">E-mail:</span>
                    <br />
                    <a href="mailto:sekretariat@cez.lodz.pl"
                        class="text-blue-600 underline hover:text-blue-800 transition-colors">
                        sekretariat@cez.lodz.pl
                    </a>
                </p>
            </div>
        </section>

        <!-- Call to Action -->
        <RouterLink to="/gra"
            class="inline-block bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors font-medium mt-8">
            Zagraj teraz w CKZiU Guessr!
        </RouterLink>
    </section>
</template>

<style scoped>
/* Component-specific styles can be added here */
</style>
