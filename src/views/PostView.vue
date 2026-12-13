<template>
  <main class="post-page">
    <h1>A Post</h1>
    <p v-if="error" role="alert">{{ error }}</p>
    <template v-if="post.id">
      <label for="post-body">Body</label>
      <textarea id="post-body" v-model="post.body"></textarea>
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
  max-width: 400px;
  margin: 0 auto;
  padding: 32px 16px;
  display: grid;
  gap: 8px;
}

textarea {
  min-height: 100px;
  padding: 8px;
}

.buttons {
  display: flex;
  gap: 8px;
}

button {
  padding: 8px 16px;
  cursor: pointer;
}
</style>