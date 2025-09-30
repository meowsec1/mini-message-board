const express = require('express');
const indexRouter = require('./routes/indexRouter');

app = express();

app.use(express.urlencoded({ extended: true }));

app.use('/', indexRouter);

app.set('views', './views');
app.set('view engine', 'ejs');


app.listen('3000', (err) => {
    if (err) {
        console.log('error', err);
    }
    console.log("Listening");
})
