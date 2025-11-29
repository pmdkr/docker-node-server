const express = require("express");

const app = express();

app.use('/', (req, res) => {
    res.json({
        "message": "Hi , i am from container",
    })
})

app.listen(3000, () => {
    console.log("app is listiong in port 3000");
})