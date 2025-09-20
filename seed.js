const db = require('./models');
const Article = db.Article;

async function seed() {
  await db.sequelize.sync(); // ensures tables exist
  await Article.create({
    title: 'My First Article',
    content: 'This is the content',
    slug: 'my-first-article',
    viewCount: 0
  });
  console.log('Seeded!');
  process.exit(); // exit after seeding
}

seed();
