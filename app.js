const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const { compile } = require('ejs');
const port = 3000;

// 1. list 보여주기
// 2. main index.html 만들기
// 3. 추가할 수 있게 만들기
// 4. 삭제 가능하게 만들기
// 5. 수정하게 수 있게 만들기
// 6. 검색?

app.set("view engine", "ejs");
app.set("views", "views");

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use("/", express.static("public"));

var ownId = 104;
var carList = [
  { _id: 101, name: "Sonata", price: 3000, year: 2020, company: "Hyundai" },
  { _id: 102, name: "Grandeur", price: 4000, year: 2022, company: "Hyundai" },
  { _id: 103, name: "S80", price: 6000, year: 2021,  company: "Volvo" },
];

// give carList to list.ejs
app.get("/list", (req, res) => {
  req.app.render("list", { carList }, (err, html) => {
    if(err) {
      throw err;
      return;
    }
    res.send(html);
  });
});

// add newCar to carList
app.post("/input", (req, res) => {
  var newCar = req.body;
  newCar._id = ownId++;
  carList = [...carList, newCar];
  res.redirect("/list");
});

// delete car from carList
app.get("/delete", (req, res) => {
  var id = Number(req.query._id);
  var idx = carList.findIndex((item, i) => {
    return item._id === id;
  });

  if(idx != -1) {
    carList.splice(idx, 1);

    res.redirect("/list");
  }
});

// find the car and give it to fixForm.ejs
app.get("/fix", (req, res) => {
  var id = Number(req.query._id);
  var idx = carList.findIndex((item, i) => {
    return item._id === id;
  });

  if(idx != -1) return;

  var car = carList[idx];

    req.app.render("fixForm", { car }, (err, html) => {
      if(err) {
        throw err;
        return;
      }
      res.send(html);
    });
});

app.post("/fix", (req, res) => {
  var id = Number(req.query._id);
  var idx = carList.findIndex((item, i) => {
    return item._id === id;
  });
  if(idx != -1) {
    carList[idx] = {
      ...carList[idx],
      ...req.body
    };

    res.redirect("/list");
  }
});

app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});