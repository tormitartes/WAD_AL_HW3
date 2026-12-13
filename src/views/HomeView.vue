<template>
  <main class="main-page">
    <div class="top-bar">
      <button class="post-action" type="button" @click="logout">
        Logout
      </button>
    </div>

    <p v-if="error">{{ error }}</p>
    <PostItem v-for="post in posts" :key="post.id" :post="post" />
    <div class="post-actions">
      <RouterLink class="post-action" :to="{ name: 'add-post' }">
        Add post
      </RouterLink>

      <button
          class="post-action"
          type="button"
          :disabled="deleting || posts.length === 0"
          @click="deleteAllPosts"
      >
        Delete all
      </button>
    </div>
  </main>
</template>

<script>
import PostItem from '../components/PostItem.vue'

export default {
  name: 'HomeView',
  components: { PostItem },

  data() {
    return {
      posts: [],
      error: '',
      deleting: false
    }
  },

  async mounted() {
    try {
      const response = await fetch('/api/posts')

      if (!response.ok) {
        throw new Error('Loading posts failed.')
      }

      this.posts = await response.json()
    } catch {
      this.error = 'Loading posts failed.'
    }
  },

  methods: {
    // asks the server to clear the httpOnly cookie, then goes to the login page
    async logout() {
      try {
        await fetch('/api/logout', { method: 'POST' })
      } finally {
        this.$router.push('/login')
      }
    },

    async deleteAllPosts() {
      this.error = ''
      this.deleting = true

      try {
        const response = await fetch('/api/posts', { method: 'DELETE' })

        if (!response.ok) {
          throw new Error('Deleting posts failed.')
        }

        this.posts = []
      } catch {
        this.error = 'Deleting posts failed.'
      } finally {
        this.deleting = false
      }
    },
  },
}
</script>

<style scoped>
.main-page {
  max-width: 750px;
  margin: 0 auto;
  padding: 20px 10px;
}

.top-bar {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

.reset-container {
  display: flex;
  justify-content: center;
  margin-top: 25px;
  margin-bottom: 20px;
}

.reset-button {
  background-color: #dc3545;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px 24px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.reset-button:hover {
  background-color: #b02a37;
}

.reset-button:active {
  transform: scale(0.98);
}

.reset-button:focus-visible {
  outline: 3px solid #ff9aa5;
  outline-offset: 3px;
}

.post-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-inline: 6px;
}

.post-action {
  display: inline-block;
  padding: 5px 16px;
  border-radius: 999px;
  background-color: #2c3e50;
  color: white;
  font-size: 16px;
  text-decoration: none;
  border: none;
  font-family: inherit;
  cursor: pointer;
}

.post-action:hover {
  background-color: #4c6078;
}

.post-action:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>