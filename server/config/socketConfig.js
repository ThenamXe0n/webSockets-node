let io;
const connectedUsers = new Map(); //stores user socket id

const initIo = (server) => {
  const { Server } = require("socket.io");
  io = new Server(server, {
    cors: {
      origin: "*",
      //   credentials: true,
    },
  }); //created socket server

  io.on("connection", (socket) => {
    socket.on("register", (userId) => {
      connectedUsers.set(userId, socket.id);
      socket.emit("online", [...connectedUsers.keys()]);
      console.log("a new user Connected");
    });

    socket.on("message", ({ msg, userId }) => {
      let reciever = connectedUsers.get(userId);
      console.log(reciever);
      io.to(reciever).emit("reply", msg);
    });

    socket.on("privatemessage", ({ to, message }) => {
      let socketId = connectedUsers.get(to)
      io.to(socketId).emit("privateMessage", message);
    });

    //connection close
    socket.on("disconnect", () => {
      for (const [userId, sockId] of connectedUsers.entries()) {
        if (sockId === socket.id) {
          connectedUsers.delete(userId);
          console.log(`User ${userId} disconnected`);
          break;
        }
      }
    });
  });

  return io;
};

const getIo = () => {
  if (!io) throw new Error("socket is not initialized");
  return io;
};

module.exports = { initIo, getIo, connectedUsers };
