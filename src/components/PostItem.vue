<template>
  <router-link class="post-link" :to="{ name: 'post', params: { id: post.id } }">
    <article class="post">
      <time class="post-date" :datetime="post.created_at">
        {{ formattedDate }}
      </time>
      <p class="post-text">{{ post.body }}</p>
    </article>
  </router-link>
</template>

<script>
export default {
  name: 'PostItem',
  props: {
    post: {
      type: Object,
      required: true,
    },
  },
  computed: {
    formattedDate() {
      return new Date(this.post.created_at).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    },
  },
}
</script>

<style scoped>
.post {
  background-color: #e0e0e0;
  border-radius: 10px;
  padding: 15px 20px;
  margin-bottom: 15px;
}

.post-meta {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  margin-bottom: 4px;

}

.post-image {
  display: block;
  width: 100%;
  border-radius: 8px;
  margin-top: 10px;
  max-height: 600px;
}

.post-text {
  margin: 12px 0 0;
}
button {
  align-items: center;
  margin-top: 15px;
  padding: 5px 15px;
  background-color: #b2abab;
  font-size: 14px;
  border-radius: 100px;
  border-color: transparent;
  cursor: pointer;
}
button:hover {
  background-color: #a3a0a0;
}
.post-date {
  display: block;
  text-align: right;
}
.post-link {
  display: block;
  color: inherit;
  text-decoration: none;
}
</style>