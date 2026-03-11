import cors from "cors";
import express from "express";

type CreateAppOptions = {
  clientOrigin: string;
};

export function createApp({ clientOrigin }: CreateAppOptions) {
  const app = express();

  app.use(
    cors({
      origin: clientOrigin,
    }),
  );
  app.use(express.json());

  app.get("/health", (_request, response) => {
    response.status(200).json({
      status: "ok",
      service: "fleet-follow-server",
      timestamp: new Date().toISOString(),
    });
  });

  return app;
}
