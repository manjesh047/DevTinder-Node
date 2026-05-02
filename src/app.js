const express = require('express');

const app = express();

app.use('/test', (req, res) => {
    res.send('Hello i am test router!');
});

// app.use((req, res) => {
//     res.send("Hello From the Server!");
// });

app.listen('3000', () => {
    console.log('App is successfully listening to localhost 3000 port.');
});