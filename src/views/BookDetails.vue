<script setup>
import { useRoute, useRouter } from "vue-router";
import { ref, onMounted } from "vue";
import BookCover from "../components/BookCover.vue";

const route = useRoute();
const router = useRouter();

const books = JSON.parse(localStorage.getItem("books")) || [];
const selectedBook = books.find((book) => book.id === Number(route.params.id));

const synopsis = ref("Loading synopsis...");

const fetchBookDetails = async () => {
  if (!selectedBook.key) {
    synopsis.value = "No synopsis available.";
    return;
  }

  try {
    const response = await fetch(
      `https://openlibrary.org${selectedBook.key}.json`,
    );

    if (!response.ok) {
      throw new Error("Could not fetch book details.");
    }

    const data = await response.json();

    synopsis.value =
      typeof data.description === "string"
        ? data.description
        : data.description?.value || "No synopsis available.";
  } catch (error) {
    console.error(error);
    synopsis.value = "Could not load synopsis.";
  }
};

onMounted(() => {
  if (selectedBook) {
    fetchBookDetails();
  }
});

const goBack = () => {
  router.push("/");
};
</script>

<template>
  <main>
    <div v-if="selectedBook" class="display-container details-container">
      <h1>Book Details</h1>

      <div class="book-profile">
        <div class="profile-cover">
          <BookCover
            v-if="selectedBook.cover"
            :src="selectedBook.cover"
            :alt="selectedBook.title"
            class="details-cover"
          />

          <div v-else class="no-cover">No cover available</div>
        </div>

        <div class="profile-info">
          <h2>{{ selectedBook.title }}</h2>

          <p>
            <strong>Author</strong>
            {{ selectedBook.author || "Unknown" }}
          </p>

          <p>
            <strong>Publication year</strong>
            {{ selectedBook.year || "Unknown" }}
          </p>
        </div>
      </div>

      <div class="details-divider"></div>

      <section class="synopsis">
        <h2>Synopsis</h2>
        <p>{{ synopsis }}</p>
      </section>

      <button class="back-button" @click="goBack">← Back to books</button>
    </div>

    <div v-else class="display-container">
      <h1>Book Not Found :[</h1>
      <button class="back-button" @click="goBack">← Back to books</button>
    </div>
  </main>
</template>
