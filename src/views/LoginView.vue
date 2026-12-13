<template>
  <main class="login-page">
    <h1>Login</h1>

    <form @submit.prevent="login">
      <label for="login-email">Email</label>
      <input
          id="login-email"
          v-model="email"
          type="email"
          autocomplete="username"
          required
      />

      <label for="login-password">Password</label>
      <input
          id="login-password"
          v-model="password"
          type="password"
          autocomplete="current-password"
          required
      />

      <button type="submit" :disabled="submitting">Login</button>
      <p v-if="error" role="alert">{{ error }}</p>
    </form>

    <RouterLink to="/signup">Sign up</RouterLink>
  </main>
</template>

<script>
export default {
  name: 'LoginView',

  data() {
    return {
      email: '',
      password: '',
      error: '',
      submitting: false,
    }
  },

  methods: {
    async login() {
      this.error = ''
      this.submitting = true

      try {
        const response = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: this.email,
            password: this.password,
          }),
        })

        if (!response.ok) {
          this.error = response.status === 401
              ? 'Invalid email or password.'
              : 'Could not log in.'
          return
        }

        await this.$router.replace({ name: 'home' })
      } catch {
        this.error = 'Could not log in.'
      } finally {
        this.submitting = false
      }
    },
  },
}
</script>

<style scoped>
.login-page {
  max-width: 400px;
  margin: 0 auto;
  padding: 32px 16px;
}

form {
  display: grid;
  gap: 8px;
  margin-bottom: 16px;
}

input,
button {
  padding: 8px;
}
</style>