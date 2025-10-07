import express from "express";
import configViewEngine from "./configs/viewEngine";
import initwebRoutes from "./routes/web";
require("dotenv").config();

import bodyParser from "body-parser";

const app = express();
const PORT = process.env.PORT || 8080;
// config view engine
configViewEngine(app);

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// init web routes
initwebRoutes(app);

app.listen(PORT, () => {
  console.log(`Server is running on the port = ${PORT}`);
});
