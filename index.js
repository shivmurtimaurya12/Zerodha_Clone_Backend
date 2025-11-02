require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const { HoldingsModel } = require("./models/HoldingsModels");
const { PositionsModel } = require("./models/PostionsModels");


// const { holdings, positions } = require("../dashboard/src/data/data");


const PORT = process.env.PORT || 8080;
const url = process.env.MONGO_URL;
const app = express();
app.use(cors());
app.use(bodyParser.json());


// // Holdings dataAdding
// app.get("/addHoldings", async (req, res) => {

// holdings.forEach((item) => {
//     const holdingsData = new HoldingsModel({
//         name: item.name,
//         qty: item.qty,
//         avg: item.avg,
//         price: item.price,
//         net: item.net,
//         day: item.day,
//     });
//     holdingsData.save();

// });
// res.send("Holdings data saved!");
// });

// Postions dataAdding
// app.get("/addPositions", async (req, res) => {

// positions.forEach((item) => {
//     const positionsData = new PositionsModel({
//         product: item.product,
//         name: item.name,
//         qty: item.qty,
//         avg: item.avg,
//         price: item.price,
//         net: item.net,
//         day: item.day,
//         isLoss: item.isLoss,
//     });
//     positionsData.save();

// });
// res.send(" Positions data saved!");
// });

app.get("/allHoldings", async (req, res) => {
    const holdingsData = await HoldingsModel.find({});
    res.json(holdingsData);
});

app.get("/allPositions", async (req, res) => {
    const positionsData = await PositionsModel.find({});
   res.json(positionsData);
})






app.listen(PORT, () => {
    console.log("app  started !")
    mongoose.connect(url);
    console.log("DB connected !");
});