<template>
  <main class="add-page">
    <div class="card">
      <h1>Add Post</h1>

      <form @submit.prevent="addPost">
        <div class="form-row">
          <label for="post-body">Body</label>
          <textarea id="post-body" placeholder="text" v-model="body" required></textarea>
        </div>
        <button class="add-btn" type="submit" :disabled="saving">Add</button>
      </form>

      <p v-if="error" role="alert">{{ error }}</p>
    </div>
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

<style scoped>
/* grey area around the card, as in Figure 3 */
.add-page {
  margin: 16px;
  padding: 32px 16px;
  display: flex;
  background-color: lightgray;
  justify-content: center;
  align-items: flex-start;
  width: calc(100% - 32px);
  max-width: 520px;
  margin: 40px auto;
  padding: 32px 16px;
}


h1 {
  font-size: 16px;
  font-weight: normal;
  text-align: center
}

.form-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin: 18px;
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

.add-btn {
  display: block;
  margin: 0 auto;
  min-width: 90px;
  padding: 8px 24px;
  border: none;
  border-radius: 999px;
  background-color: #8fb0e6;
  font-size: 15px;
  cursor: pointer;
  
}

.add-btn:hover {
  background-color: #6f9bdc;
}

@media (max-width: 480px) {
  .form-row {
    flex-direction: column;
    align-items: stretch;
    gap: 6px;
  }

  textarea {
    max-width: none;
  }
}
</style>