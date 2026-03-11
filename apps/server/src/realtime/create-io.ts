import type { Server as HttpServer } from "node:http";
import { Server } from "socket.io";

type CreateIoOptions = {
  clientOrigin: string;
};

export function createIo(server: HttpServer, { clientOrigin }: CreateIoOptions) {
  const io = new Server(server, {
    cors: {
      origin: clientOrigin,
    },
  });

  io.on("connection", (socket) => {
    console.info(`Socket connected: ${socket.id}`);

    socket.on("disconnect", (reason) => {
      console.info(`Socket disconnected: ${socket.id} (${reason})`);
    });
  });

  return io;
}
