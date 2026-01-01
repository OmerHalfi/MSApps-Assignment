import express from "express";
import routes from "./src/routes/index.ts";
import cors from "cors";

const app = express();
const port = 8000;

app.use(cors());
app.use(routes);

app.listen(port, () => {
  console.log("listening");
});
