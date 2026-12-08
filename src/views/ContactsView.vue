<template>
  <main class="contacts-page">
    <section class="contacts-card" aria-labelledby="contacts-title">
      <div class="contacts-heading">
        <h1 id="contacts-title">Contacts</h1>
        <p class="team-name">Team AL</p>
      </div>

      <h2>Team members</h2>
      <ul class="member-list">
        <li>Tormi Tartes</li>
        <li>Kristofer Voodla</li>
        <li>Kerdo Timak</li>
      </ul>

      <a
          class="repo-link"
          href="https://github.com/tormitartes/WAD_AL_HW3/tree/hw4"
          target="_blank"
          rel="noopener"
      >
        HW4 repository on GitHub
      </a>
    </section>
  </main>
</template>

<style scoped>
.contacts-page {
  max-width: 560px;
  margin: 0 auto;
  padding: 40px 16px;
}

.contacts-card {
  padding: clamp(20px, 5vw, 32px);
  border: 1px solid #dfe5ec;
  border-radius: 16px;
  background-color: #fff;
  color: #17283e;
}

.contacts-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 24px;
}

.contacts-heading h1 {
  margin: 0;
  font-size: 28px;
}

.team-name {
  margin: 0;
  padding: 5px 12px;
  border-radius: 999px;
  background-color: #e7effa;
  font-size: 14px;
  font-weight: 600;
}

.contacts-card h2 {
  margin: 0 0 8px;
  font-size: 16px;
}

.member-list {
  margin: 0 0 24px;
  padding: 0;
  list-style: none;
}

.member-list li {
  padding: 10px 0;
  border-bottom: 1px solid #e6ebf0;
}

.repo-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 999px;
  background-color: #9abce5;
  color: #17283e;
  font-size: 14px;
  text-decoration: none;
}

.repo-link:hover {
  background-color: #83abd8;
}

.repo-link:focus-visible {
  outline: 2px solid #17283e;
  outline-offset: 3px;
}
</style>