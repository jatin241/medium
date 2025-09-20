const express = require('express');
const bodyParser = require('body-parser');
const db = require('./models'); 
const cors = require('cors');
const categoriesRouter=require("./routes/categories")

const app = express();
app.use(cors()); // <-- enable CORS
app.use(bodyParser.json());

const articleRoutes = require('./routes/articles');
app.use('/articles', articleRoutes);
app.use('/categories',categoriesRouter)


const PORT = 3000;
app.listen(PORT, async () => {
  console.log(`Server running at http://localhost:${PORT}`);
  await db.sequelize.authenticate();
  console.log('Database connected');
});
