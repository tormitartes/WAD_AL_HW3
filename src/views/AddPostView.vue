<template>
  <main>
    <h1>Add Post</h1>

    <form @submit.prevent="addPost">
      <label for="post-body">Post text</label>
      <textarea id="post-body" v-model="body" required></textarea>
      <button type="submit" :disabled="saving">Add Post</button>
    </form>

    <p v-if="error" role="alert">{{ error }}</p>
  </main>
</template>

<script>
export default {
  name: 'AddPostView',

  data() {
    return {
      body: '',
      error: '',
      saving: false,
    }
  },

  methods: {
    async addPost() {
      this.error = ''
      this.saving = true

      try {
        const response = await fetch('/api/posts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ body: this.body }),
        })

        if (!response.ok) {
          const result = await response.json()
          throw new Error(result.error || 'Could not create post')
        }

        await this.$router.push({ name: 'home' })
      } catch (error) {
        this.error = error.message
      } finally {
        this.saving = false
      }
    },
  },
}
</script>