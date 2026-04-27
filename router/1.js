var express = require('express');
var router = express.Router();

let data = [
    {id:1,name:"john",branch:"it",contact:1234567890,city:"ahmedabad"},
    {id:2,name:"jane",branch:"cs",contact:987654321,city:"surat"},
    {id:3,name:"smith",branch:"me",contact:1111111111,city:"baroda"},
    {id:4,name:"johnson",branch:"ce",contact:2222222222,city:"rajkot"},
    {id:5,name:"williams",branch:"it",contact:3333333333,city:"vadodara"},
    {id:6,name:"brown",branch:"cs",contact:4444444444,city:"valsad"}
];

router.get("/",function(req,res){
    res.set('Content-Type', 'text/html');
    for(i in data){
        res.write("<h1>"+data[i].id+" "+data[i].name+" "+data[i].branch+" "+data[i].contact+" "+data[i].city+"</h1>");
    }
    res.end();
});
router.get("/:id",function(req,res){
    var con_data = data.filter(function(item){
        return item.id == req.params.id;
    });
    res.set('Content-Type', 'text/html');
    if(con_data.length > 0){
        res.write("<h1>"+con_data[0].id+" "+con_data[0].name+" "+con_data[0].branch+" "+con_data[0].contact+" "+con_data[0].city+"</h1>");
    }
    else{
        res.write("<h1>Data not found</h1>");
    }
    res.end();
});
module.exports = router;