import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express"
import swaggerDocument from "./docs/swagger.json"

// import { ALLOWED_ORIGIN } from "./config";
import routesUsers from "./routers/users.routes.js";
import routesProducts from "./routers/products.routes"

const app = express();

app.use(express.json());
// app.use(cors({ origin: ALLOWED_ORIGIN }));
app.use(cors());

app.use("/api/users", routesUsers);
app.use("/api/products/", routesProducts)
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use("/static", express.static('public'));

export default app;