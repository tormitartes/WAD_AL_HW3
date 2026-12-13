<template>
  <main class="post-page">
    <h1>A Post</h1>

    <p v-if="error" role="alert">{{ error }}</p>

    <template v-if="post.id">
      <div class="form-row">
        <label for="post-body">Body</label>
        <textarea id="post-body" placeholder="text" v-model="post.body"></textarea>
      </div>
      <div class="buttons">
        <button @click="updatePost" class="updatePost">Update</button>
        <button @click="deletePost" class="deletePost">Delete</button>
      </div>
    </template>
  </main>
</template>

<script>
export default {
  name: 'PostView',
  data() {
    return {
      post: { id: '', body: '' },
      error: '',
    }
  },
  methods: {
    fetchAPost(id) {
      fetch(`/api/posts/${id}`)
        .then((response) => {
          if (!response.ok) {
            throw new Error('Post not found.')
          }
          return response.json()
        })
        .then((data) => (this.post = data))
        .catch((err) => (this.error = err.message))
    },
    updatePost() {
      fetch(`/api/posts/${this.post.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body: this.post.body }),
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error('Could not update the post.')
          }
          this.$router.push({ name: 'home' })
        })
        .catch((err) => (this.error = err.message))
    },
    deletePost() {
      fetch(`/api/posts/${this.post.id}`, { method: 'DELETE' })
        .then((response) => {
          if (!response.ok) {
            throw new Error('Could not delete the post.')
          }
          this.$router.push({ name: 'home' })
        })
        .catch((err) => (this.error = err.message))
    },
  },
  mounted() {
    this.fetchAPost(this.$route.params.id)
  },
}
</script>

<style scoped>
.post-page {
  margin: 16px;
  padding: 32px 16px;
  display: block;
  background-color: lightgray;
  width: calc(100% - 32px);
  max-width: 520px;
  margin: 40px auto;
  padding: 32px 16px;
}

h1 {
  font-size: 16px;
  font-weight: normal;
  text-align: center;
}

.form-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin: 18px 18px 18px 70px;
}

label {
  font-size: 17px;
}

textarea {
  max-width: 280px;
  min-width: 0;
  min-height: 42px;
  padding: 10px 14px;
  border: none;
  border-radius: 10px;
  text-align: center;
}

.buttons {
  display: flex;
  justify-content: center;
  gap: 14px;
}

button {
  min-width: 90px;
  padding: 8px 24px;
  border: none;
  border-radius: 999px;
  background-color: #8fb0e6;
  font-size: 15px;
  cursor: pointer;
}

button:hover {
  background-color: #6f9bdc;
}

[role='alert'] {
  text-align: center;
  color: #8a1f1b;
}

@media (max-width: 480px) {
  .form-row {
    flex-direction: column;
    align-items: stretch;
    gap: 6px;
    margin: 18px;
  }

  textarea {
    max-width: none;
  }
}
</style>