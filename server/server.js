const express = require("express");
const { createServer } = require("http");
const { initIo } = require("./config/socketConfig");
const cors = require("cors")
const cookieParser = require("cookie-parser");
const path = require("path");

const app = express();
const server = createServer(app);

const io = initIo(server);
app.set("io", io);

//routes imports

//middlewares
app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

server.listen(8080, () => {
  console.log("socket server is running ");
});
