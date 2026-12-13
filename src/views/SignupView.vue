<template>
  <main class="signup-page">
    <form class="signup-form" @submit.prevent="signup">
      <div class="form-row">
        <label for="email">Email</label>
        <input id="email" type="email" placeholder="Email" v-model="email" required />
      </div>
      <div class="form-row">
        <label for="password">Password</label>
        <input
          id="password"
          placeholder="Password"
          v-model="password"
          required
        />
      </div>

      <button class="signup-btn" type="submit" :disabled="saving">Signup</button>

      <!-- password rules that are not satisfied -->
      <div v-if="submitted && failedRules.length" class="error-box" role="alert">
        <p>The password is not valid -</p>
        <ul>
          <li v-for="rule in failedRules" :key="rule.label">{{ rule.label }}</li>
        </ul>
      </div>

      <!-- error sent by the server (for example: email already registered) -->
      <p v-if="error" class="error-box" role="alert">{{ error }}</p>
    </form>
  </main>
</template>

<script>
export default {
  name: 'SignupView',

  data() {
    return {
      email: '',
      password: '',
      submitted: false,
      error: '',
      saving: false,
      // each rule: text shown to the user + a function that checks the password
      rules: [
        {
          label: 'The password should be at least 8 characters and less than 15 characters',
          test: (p) => p.length >= 8 && p.length < 15,
        },
        {
          label: 'Includes at least one uppercase alphabet character',
          test: (p) => /\p{Lu}/u.test(p),
        },
        {
          label: 'Includes at least two lowercase alphabet characters',
          test: (p) => (p.match(/\p{Ll}/gu) || []).length >= 2,
        },
        {
          label: 'Includes at least one numeric value',
          test: (p) => /[0-9]/.test(p),
        },
        {
          label: 'It should start with an uppercase letter',
          test: (p) => /^\p{Lu}/u.test(p),
        },
        {
          label: 'It should include the character "_"',
          test: (p) => p.includes('_'),
        },
      ],
    }
  },

  computed: {
    // the rules that the current password does not satisfy
    failedRules() {
      return this.rules.filter((rule) => !rule.test(this.password))
    },
  },

  methods: {
    async signup() {
      this.error = ''
      this.submitted = true

      // do not contact the server when the password breaks a rule
      if (this.failedRules.length > 0) {
        return
      }

      this.saving = true

      try {
        // the server checks if the email exists, saves the user and returns a JWT
        const response = await fetch('/api/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: this.email, password: this.password }),
        })
        const data = await response.json().catch(() => ({}))

        if (!response.ok) {
          throw new Error(data.error || 'Signup failed.')
        }

        // the JWT cookie is already set, so the user is logged in
        await this.$router.push({ name: 'home' })
      } catch (err) {
        this.error = err.message
      } finally {
        this.saving = false
      }
    },
  },
}
</script>

<style scoped>
.signup-page {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 40px 16px;
}

.signup-form {
  width: 100%;
  max-width: 420px;
  padding: 24px;
  background-color: lightgray;
  border-radius: 14px;
  text-align: center;
}

.form-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 16px;
}

.form-row label {
  font-size: 15px;
}

.form-row input {
  flex: 1;
  max-width: 260px;
  min-width: 0;
  padding: 10px 14px;
  border: none;
  border-radius: 10px;
  background-color: white;
  font-family: inherit;
  font-size: 14px;
}

.form-row input:focus {
  outline: 2px solid #6f9bdc;
}

.signup-btn {
  min-width: 100px;
  padding: 8px 24px;
  border: none;
  border-radius: 999px;
  background-color: #8fb0e6;
  font-size: 15px;
  cursor: pointer;
}

.signup-btn:hover:not(:disabled) {
  background-color: #6f9bdc;
}

.signup-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error-box {
  margin: 16px 0 0;
  padding: 8px 12px;
  background-color: #fbe3e3;
  border: 1px solid #d9534f;
  border-radius: 8px;
  color: #8a1f1b;
  font-size: 14px;
  text-align: left;
}

.error-box p {
  margin: 0 0 4px;
  font-weight: bold;
}

.error-box ul {
  margin: 0;
  padding-left: 20px;
}

@media (max-width: 480px) {
  .form-row {
    flex-direction: column;
    align-items: stretch;
    gap: 6px;
  }

  .form-row input {
    max-width: none;
  }
}
</style>