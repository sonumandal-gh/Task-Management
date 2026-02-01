const path= require("path");
const express = require("express");
const taskRouter = require('./routes/taskRouter');

const app = express();

// View Engine
app.set('view engine', 'ejs');
app.set('views', 'views');

// Body Parser
app.use(express.urlencoded({ extended: true }));

// Static Files
app.use(express.static(path.join(__dirname, 'public')));

app.use('/',taskRouter);

app.use((req, res) => {
  res.status(404).render('404', {
    PageTitle: '404 | Page Not Found',
    cssFile: '404'
  });
});

// Server
const PORT = 3100;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
