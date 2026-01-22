<template>
  <div class="w-full">
    <section class="w-full">
      <div class="relative w-full h-fit flex flex-col items-center justify-center">
        <div class="w-full h-full bg-black/50 absolute z-10"></div>
        <div class="w-full h-full flex flex-col items-center justify-center font-figtree absolute text-white z-20">
          <div class="w-1/2 md:w-1/3 text-center">
            <h1 class="text-2xl md:text-4xl lg:text-6xl font-bold">Trendiest 
              Hangout Place</h1>
            <button
              class="w-fit px-4 py-2 rounded-lg bg-[#6A1019] mt-6 cursor-pointer hover:bg-[#3d0a0f] shadow-md shadow-black">Lihat
              Event
              Terdekat</button>
          </div>
        </div>
        <img src="../assets/backgrounds/home-header.png" alt="home-header"
          class="w-full h-96 md:h-auto object-cover z-0">
      </div>
      <div class="relative z-20 w-full -mt-3 md:-mt-8 h-fit">
        <img src="../assets/backgrounds/home-header-sub-bg.png" alt="home-header-sub"
          class="w-screen object-cover z-20">
      </div>
    </section>
    <section class="w-full">
      <div class="w-full flex flex-col md:flex-row flex-wrap md:flex-nowrap h-fit md:h-screen">
        <div class="w-full h-fit md:h-full md:w-1/2 flex flex-col justify-between">
          <div class="w-full p-4 md:p-8 lg:p-12 flex flex-col items-center md:items-start">
            <img src="../assets/icons/est-red.png" alt="est-logo-section-desc">
            <div class="flex gap-2 font-figtree mt-8 w-full justify-center md:justify-start">
              <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold">ABOUT</h2>
              <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold text-[#6A1019]">EST. Jakarta</h2>
            </div>
            <div class="w-full font-figtree my-4">
              <p class="text-lg text-justify md:text-start">EST. Jakarta is inspired by the iconic red brick
                architecture
                of Lower Manhattan,
                reflecting its urban
                heritage and authentic spirit. With a sleek, minimalist design and a maroon color palette evoking
                memories
                of classic red brick buildings, the space is designed to blend creativity with an authentic urban feel.
              </p>
            </div>
          </div>
          <img class="my-8 md:my-0" src="../assets/props/checkerboard.png" alt="checkerboard-content">
        </div>
        <div class="w-full md:w-1/2 h-full">
          <div class="w-full grid grid-cols-2 gap-2 p-4 md:p-8 lg:p-12 items-start">
            <div class="flex flex-col gap-2">
              <img class="w-full object-cover" src="../assets/backgrounds/about-est-1.png" alt="about-est-1">
              <img class="w-full object-cover" src="../assets/backgrounds/about-est-3.png" alt="about-est-3">
            </div>
            <div class="flex flex-col gap-2">
              <img class="w-full object-cover" src="../assets/backgrounds/about-est-2.png" alt="about-est-2">
              <img class="w-full object-cover" src="../assets/backgrounds/about-est-4.png" alt="about-est-4">
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="relative w-full p-4 md:p-8 min-h-screen bg-linear-to-r from-[#6A1019] to-[#A33C25]">
      <div class="w-full flex flex-col md:flex-row justify-between items-center">
        <img class="absolute lg:relative top-0 left-0 order-1 md:order-1 w-1/3 lg:w-auto"
          src="../assets/props/why-est-1.png" alt="why-est-1">
        <div class="order-3 md:order-2 w-full md:w-fit flex gap-2 font-figtree mt-8 justify-center md:justify-start">
          <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white">WHY</h2>
          <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold text-[#F1D6A3]">EST. Jakarta</h2>
        </div>
        <img class="order-2 md:order-3 w-1/5 md:w-auto" src="../assets/props/why-est-2.png" alt="why-est-2">
      </div>
      <div
        class="w-full flex flex-col md:flex-row justify-center items-start mt-4 md:mt-8 lg:mt-12 gap-8 md:gap-4 lg:gap-2 flex-wrap md:flex-nowrap">
        <div class="w-full md:w-1/3 lg:w-1/4 flex flex-col">
          <img src="../assets/backgrounds/why-est-bg-1.png" alt="why-est-bg-1">
          <div class="flex gap-2 font-figtree items-center justify-center">
            <div>
              <h2 class="text-white text-8xl md:text-5xl lg:text-8xl font-light">01</h2>
            </div>
            <div>
              <h2 class="text-white text-4xl md:text-2xl lg:text-4xl">Culinary Exploration</h2>
            </div>
          </div>
          <p class="font-figtree text-[#F1D6A3]">
            <span class="text-white">EST. Jakarta</span>
            provides a space for culinary exploration, allowing tenants, visitors, and the local community to enjoy a
            variety of unique and innovative flavors.
          </p>
        </div>
        <div class="w-full md:w-1/3 lg:w-1/4 flex flex-col">
          <img src="../assets/backgrounds/why-est-bg-2.png" alt="why-est-bg-2">
          <div class="flex gap-2 font-figtree items-center justify-start">
            <div>
              <h2 class="text-white text-8xl md:text-5xl lg:text-8xl font-light">02</h2>
            </div>
            <div class="w-1/2">
              <h2 class="text-white text-4xl md:text-2xl lg:text-4xl">Creative Hub</h2>
            </div>
          </div>
          <p class="font-figtree text-[#F1D6A3]">
            <span class="text-white">EST. Jakarta</span>
            providing flexible space and equipped with modern facilities that support various creative activities, from
            digital content production, visual art creation, to developing new business ideas.
          </p>
        </div>
        <div class="w-full md:w-1/3 lg:w-1/4 flex flex-col">
          <img src="../assets/backgrounds/why-est-bg-3.png" alt="why-est-bg-3">
          <div class="flex gap-2 font-figtree items-center justify-center">
            <div>
              <h2 class="text-white text-8xl md:text-5xl lg:text-8xl font-light">03</h2>
            </div>
            <div>
              <h2 class="text-white text-4xl md:text-2xl lg:text-4xl">Community Engagement</h2>
            </div>
          </div>
          <p class="font-figtree text-[#F1D6A3]">
            <span class="text-white">EST. Jakarta</span>
            is committed to fostering strong community and tenant relationships through engaging events like music
            festivals, bazaars, sports, and workshops that inspire creativity and participation.
          </p>
        </div>
      </div>
      <div class="h-20 md:h-32 lg:h-64"></div>
      <img class="w-full absolute left-0 bottom-0" src="../assets/props/bricks.png" alt="why-est-bricks">
    </section>
    <section class="w-full min-h-screen bg-[#d9d9d9] pt-4 md:pt-8 lg:pt-16">
      <div class="flex flex-wrap gap-4 justify-center md:justify-start text-center">
        <img class="w-full md:w-1/3 my-0" src="../assets/props/checkerboard-red.png" alt="checkerboard-visi-red">
        <div class="flex gap-2 font-figtree w-full md:w-fit justify-center md:justify-start">
          <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold">VISI</h2>
          <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold text-[#6A1019]">EST. Jakarta</h2>
        </div>
      </div>
      <div class="mt-4 md:mt-8 lg:mt-12 w-full p-4 md:p-8 lg:px-20 flex justify-center items-center flex-col relative">
        <img src="../assets/props/hanger.png" alt="hanger-visi-1" class="z-10">
        <div class="p-4 md:p-8 text-white bg-[#6A1019] w-full md:w-4/5 text-center -mt-2 md:-mt-4 lg:-mt-6">
          Kami memiliki visi untuk menjadikan EST. sebagai jaringan kreatif nasional, dengan kehadiran tidak hanya di
          Jakarta tetapi juga di kota-kota besar lainnya di Indonesia, seperti EST. Yogyakarta, EST. Surabaya, dan
          seterusnya.
        </div>
        <img class="absolute -mb-4 bottom-0 right-0 w-18 md:w-24 lg:w-36" src="../assets/props/est-circle-orange.png"
          alt="est-circle-visi">
      </div>
      <div class="w-full flex flex-col items-center mt-4 relative">
        <img class="absolute right-0 w-14 md:w-18 lg:w-28" src="../assets/props/est-circle-red-full.png"
          alt="est-circle-misi">
        <div class="flex gap-2 font-figtree w-full md:w-3/4 justify-center md:justify-start">
          <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold">MISI</h2>
          <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold text-[#6A1019]">EST. Jakarta</h2>
        </div>
        <div class="w-full md:w-3/4 flex justify-center flex-wrap gap-0">
          <div class="w-full md:w-1/2 p-4 md:p-8">
            <div class="mt-4 md:mt-8 lg:mt-12 w-full flex justify-center items-center flex-col">
              <img src="../assets/props/hanger.png" alt="hanger-visi-1" class="z-10">
              <div
                class="p-4 md:p-8 text-white bg-[#6A1019] w-full lg:w-4/5 -mt-2 min-h-fit md:min-h-[50vh] lg:min-h-60">
                <p class="font-bold">Mendorong Keterlibatan Komunitas:</p>
                <p class="text-justify">Membangun hubungan yang kuat dengan komunitas lokal dan tenant melalui acara,
                  workshop, dan inisiatif
                  yang inklusif, menciptakan lingkungan yang ramah dan mendukung kolaborasi serta partisipasi aktif dari
                  semua pihak.</p>
              </div>
            </div>
          </div>
          <div class="w-full md:w-1/2 p-4 md:p-8">
            <div class="mt-4 md:mt-8 lg:mt-12 w-full flex justify-center items-center flex-col">
              <img src="../assets/props/hanger.png" alt="hanger-visi-1" class="z-10">
              <div
                class="p-4 md:p-8 text-white bg-[#6A1019] w-full lg:w-4/5 -mt-2 min-h-fit md:min-h-[50vh] lg:min-h-60">
                <p class="font-bold">Menghubungkan Kreativitas dengan Bisnis:</p>
                <p class="text-justify">
                  Menjadi jembatan yang menghubungkan ide-ide kreatif dengan peluang bisnis, membantu tenant untuk
                  tumbuh dan berkembang dalam ekosistem yang didukung oleh inovasi, keragaman, dan kolaborasi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="w-full flex justify-end items-end pb-4 md:pb-8 lg:pb-12 relative">
        <img class="w-full md:w-1/3 my-0 rotate-y-180" src="../assets/props/checkerboard-red.png"
          alt="checkerboard-visi-red">
      </div>
    </section>
    <section class="w-full h-fit flex flex-col items-center bg-[#6A1019] p-4 md:p-8 lg:p-12">
      <div class="w-full flex justify-center">
        <div class="w-full md:w-fit flex gap-2 font-figtree mt-8 justify-center md:justify-start">
          <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white">OUR</h2>
          <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold text-[#F1D6A3]">LOCATION</h2>
        </div>
      </div>

      <div class="w-full my-6 flex justify-center py-8">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.9861564004036!2d106.87483107508186!3d-6.2655503613392085!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3c2d838e4fd%3A0x7db1bbafe739321!2sEST%20Jakarta!5e0!3m2!1sen!2sid!4v1767944566858!5m2!1sen!2sid"
          width="1080" height="450" style="border:0;" allowfullscreen="true" loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
    </section>
    <Footer />
  </div>
</template>
<script setup>
import Footer from '~/components/Footer.vue';

useHead({
  title: 'Home | EST Jakarta'
})
</script>
<style>
.font-figtree {
  font-family: 'Figtree', sans-serif;
}
</style>