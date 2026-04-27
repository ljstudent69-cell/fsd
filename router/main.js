let express = require('express');
let app = express();

let api = require("./1.js");
app.use("/",api);

app.listen(3000,function(){
    console.log("server is running on port 3000");
});