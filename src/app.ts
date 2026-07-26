import express, { type Express, type Request, type Response} from "express";

const app: Express = express();

app.get("/ping", (_req : Request, res: Response) => {
  return res.status(200).json({
    status: 200,
    message: "PONG",
  });
});

export default app;
