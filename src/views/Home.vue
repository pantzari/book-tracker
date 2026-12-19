<script setup>
import { ref, watch, computed } from "vue";
import { useRouter } from "vue-router";

const bookForm = ref(null);

const bookTitle = ref("");
const bookCover = ref("");
const bookAuthor = ref("");
const bookKey = ref("");
const bookYear = ref("");

const router = useRouter();

const books = ref(JSON.parse(localStorage.getItem("books")) || []);

const openForm = () => {
  bookForm.value.showModal();
};

const saveBook = () => {
  books.value.push({
    id: Date.now(),
    title: bookTitle.value,
    cover: bookCover.value,
    author: bookAuthor.value,
    key: bookKey.value,
    year: bookYear.value,
  });

  bookTitle.value = "";
  bookCover.value = "";
  bookAuthor.value = "";
  bookKey.value = "";
  bookYear.value = "";

  bookForm.value.close();
};

// Close form if you click outside it
const closeOnBackdrop = (event) => {
  if (event.target === bookForm.value) {
    bookForm.value.close();

    bookTitle.value = "";
    bookCover.value = "";
    bookAuthor.value = "";
    bookKey.value = "";
    bookYear.value = "";

    searchText.value = "";
    results.value = [];
    errorMsg.value = "";
    showManual.value = false;
  }
};

// Store books locally
watch(
  books,
  (newBooks) => {
    localStorage.setItem("books", JSON.stringify(newBooks));
  },
  { deep: true },
);

// Delete book
const delBook = (id) => {
  books.value = books.value.filter((book) => book.id !== id);
};

// Search saved books
const searchQ = ref("");

const searchBooks = computed(() => {
  const typedBook = searchQ.value.toLocaleLowerCase().trim();

  return books.value.filter(
    (book) =>
      book.title.toLocaleLowerCase().includes(typedBook) ||
      book.author.toLocaleLowerCase().includes(typedBook),
  );
});

const showAll = ref(false);

const visibleBooks = computed(() => {
  return showAll.value ? searchBooks.value : searchBooks.value.slice(0, 8);
});

// Online book search
const results = ref([]);
const isLoading = ref(false);
const errorMsg = ref("");
const searchText = ref("");
const showManual = ref(false);

const searchOnline = async (text) => {
  if (!text.trim()) return;

  isLoading.value = true;
  errorMsg.value = "";

  try {
    const response = await fetch(
      `https://openlibrary.org/search.json?q=${encodeURIComponent(text)}&limit=10&fields=key,title,author_name,cover_i,first_publish_year`,
    );

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const data = await response.json();
    results.value = data.docs;

    if (data.docs.length === 0) {
      errorMsg.value = "No books found.";
    }
  } catch (error) {
    errorMsg.value =
      "Could not load books. Check your connection and try again.";
  } finally {
    isLoading.value = false;
  }
};

const fetchBook = (item) => {
  bookTitle.value = item.title;

  bookAuthor.value = item.author_name ? item.author_name[0] : "Unknown Author";

  bookKey.value = item.key;
  bookYear.value = item.first_publish_year || "";

  bookCover.value = item.cover_i
    ? `https://covers.openlibrary.org/b/id/${item.cover_i}-M.jpg`
    : "";

  results.value = [];
  showManual.value = true;
};

// Navigate to book details
const viewBook = (id) => {
  router.push(`/books/${id}`);
};
</script>

<template>
  <main>
    <section class="display-container">
      <h1>Book Tracker</h1>

      <div class="search-bar">
        <input
          v-model="searchQ"
          type="text"
          placeholder="Search for a book..."
        />

        <span class="search-icon">
          <svg viewBox="0 0 24 24" fill="none">
            <circle cx="10" cy="10" r="6" />
            <path d="M14.5 14.5L20 20" />
          </svg>
        </span>
      </div>

      <div class="top-wrap">
        <h2>My Books</h2>
        <button class="add" @click="openForm">+</button>
      </div>

      <p class="empty" v-if="searchBooks.length === 0">
        {{
          books.length === 0
            ? "No books yet. Press + to add one."
            : "No books match your search."
        }}
      </p>

      <div class="book-list">
        <div
          class="book"
          v-for="book in visibleBooks"
          :key="book.id"
          @click="viewBook(book.id)"
        >
          <div class="cover-container">
            <img :src="book.cover" alt="Book Cover" />
          </div>

          <div class="info-wrapper">
            <div class="title" :title="book.title">
              {{ book.title }}
            </div>

            <div class="author" :title="book.author">
              {{ book.author }}
            </div>

            <button
              class="delete"
              @click.stop="delBook(book.id)"
              aria-label="Delete book"
            >
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M3 6h18" />
                <path d="M8 6V4h8v2" />
                <path d="M19 6l-1 14H6L5 6" />
                <path d="M10 11v6" />
                <path d="M14 11v6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div class="more-wrap" v-if="searchBooks.length > 8">
        <button class="more" @click="showAll = !showAll">
          {{ showAll ? "Show less" : "Show more" }}
        </button>
      </div>
    </section>
  </main>

  <dialog ref="bookForm" @click="closeOnBackdrop">
    <h3>Add a Book</h3>

    <form @submit.prevent="saveBook">
      <div class="online-search">
        <div class="search-field">
          <svg viewBox="0 0 24 24" fill="none">
            <circle cx="10" cy="10" r="6" />
            <path d="M14.5 14.5L20 20" />
          </svg>

          <input
            v-model="searchText"
            type="text"
            placeholder="Search online..."
            @keydown.enter.prevent="searchOnline(searchText)"
          />
        </div>

        <button
          class="search-btn"
          type="button"
          @click="searchOnline(searchText)"
        >
          Search
        </button>
      </div>

      <p v-if="isLoading">Searching...</p>
      <p v-else-if="errorMsg">{{ errorMsg }}</p>

      <ul class="results" v-if="results.length">
        <li v-for="item in results" :key="item.key">
          <button type="button" class="result" @click="fetchBook(item)">
            <img
              v-if="item.cover_i"
              :src="`https://covers.openlibrary.org/b/id/${item.cover_i}-S.jpg`"
              alt=""
            />

            <span v-else class="no-cover"></span>

            <span>
              <strong>{{ item.title }}</strong>

              <small>
                {{ item.author_name ? item.author_name[0] : "Unknown author" }}

                <template v-if="item.first_publish_year">
                  · {{ item.first_publish_year }}
                </template>
              </small>
            </span>
          </button>
        </li>
      </ul>

      <button
        class="manual-toggle"
        type="button"
        @click="showManual = !showManual"
      >
        <span>Or add by hand</span>

        <svg :class="{ open: showManual }" viewBox="0 0 24 24" fill="none">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <div v-if="showManual" class="manual">
        <label>
          Book Title
          <input
            v-model="bookTitle"
            type="text"
            placeholder="Enter book title..."
          />
        </label>

        <label>
          Cover Image URL
          <input
            v-model="bookCover"
            type="url"
            placeholder="Paste the cover image link..."
          />
        </label>

        <label>
          Author Name
          <input
            v-model="bookAuthor"
            type="text"
            placeholder="Enter the author's name..."
          />
        </label>
      </div>

      <div class="formBtns">
        <button class="btn" type="button" @click="bookForm.close()">
          Cancel
        </button>

        <button class="btn" type="submit">Save book</button>
      </div>
    </form>
  </dialog>
</template>
