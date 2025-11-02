const {model} = require("mongoose");

const { OrdersSchema} = require("../schemas/WatchlistSchema");

const OrdersModel = new model("order", OrdersSchema);

module.exports = {OrdersModel};