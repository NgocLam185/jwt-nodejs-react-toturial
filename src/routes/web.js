import express from 'express';

const router = express.Router();

const initwebRoutes = (app) => {
    router.get("/", (req, res) => {
        return res.send("Hello World");

    })
    return app.use("/", router);
}
export default initwebRoutes;