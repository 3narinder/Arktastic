// const path = require("path");
const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");
const cors = require("cors");
const passport = require("passport");
const helmet = require("helmet");
const cron = require("node-cron");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const jwt = require("jsonwebtoken");
const keys = require("./config/keys");

// App Init
const app = express();

// live chat
const httpServer = require("http").createServer(app);
const io = require("socket.io")(httpServer, {
  cors: {
    origin: [
      require("./config/keys").app.dashURL,
      require("./config/keys").app.clientURL,
      require("./config/keys").app.deliveryURL,
    ],
    methods: ["GET", "POST"],
  },
});

require("./config/passport")(passport);

const connectDB = require("./config/db.js");

// Loading Routes
const productRoutes = require("./routes/productRoutes.js");
const productSearchRoutes = require("./routes/productSearchRoutes.js");
const collectionRoutes = require("./routes/collectionRoutes.js");
const s3Routes = require("./routes/s3Routes.js");
const merchantRoutes = require("./routes/merchantRoutes.js");
const orderRoutes = require("./routes/orderRoutes.js");
const orderProductRoutes = require("./routes/orderProductRoutes.js");
const reviewRoutes = require("./routes/reviewRoutes.js");
const addressRoutes = require("./routes/addressRoutes.js");
const authRoutes = require("./routes/authRoutes.js");
const customerRoutes = require("./routes/customerRoutes.js");
const paymentRoutes = require("./routes/paymentRoutes.js");
const departmentRoutes = require("./routes/departmentRoutes.js");
const categoryRoutes = require("./routes/categoryRoutes.js");
const adminRoutes = require("./routes/adminRoutes.js");
const emailRoutes = require("./routes/emailRoutes.js");
const deliveryRoutes = require("./routes/deliveryRoutes.js");
const brandRoutes = require("./routes/brandRoutes.js");
const chatMessageRoutes = require("./routes/chatMessageRoutes.js");
const notificationRoutes = require("./routes/notificationRoutes.js");
const superAdminRoutes = require("./routes/superAdminRoutes.js");
const ticketRoutes = require("./routes/ticketRoutes.js");
const enquiryRoutes = require("./routes/enquiryRoutes.js");
const couponRoutes = require("./routes/couponRoutes");
const exportRoutes = require("./routes/exportRoutes");
const offerTagRoutes = require("./routes/offerTagRoutes");
const pageRoutes = require("./routes/pageRoutes");
const systemSettingsRoutes = require("./routes/systemSettingsRoutes");
const blogPostRoutes = require("./routes/blogPostRoutes");
const blogCategoryRoutes = require("./routes/blogCategoryRoutes");
const reportRoutes = require("./routes/reportRoutes");
const apiRoutes = require("./routes/apiRoutes");
const routineRoutes = require("./routes/routineRoutes");

// Connection
dotenv.config();
connectDB();

const { secret, tokenExp } = keys.jwt;

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}
// Port Config
const PORT = process.env.PORT || 8080;

// Middleware
app.use(helmet());
app.use(express.json({ limit: "50mb" }));
app.use(
  express.urlencoded({
    extended: true,
  })
);
app.use(
  cors({
    origin: [
      require("./config/keys").app.dashURL,
      require("./config/keys").app.clientURL,
      require("./config/keys").app.deliveryURL,
    ],
  })
);
app.set("view engine", "ejs");
// app.use(
//   cookieSession({
//     // milliseconds of a day
//     maxAge: 24 * 60 * 60 * 1000,
//     keys: "shinchan",
//   })
// );
app.use(
  session({
    resave: false,
    saveUninitialized: true,
    secret: "doraemon",
  })
);
app.use(cookieParser());
app.use(passport.initialize());
app.use(passport.session());
app.set("io", io);
app.use(express.static(__dirname + "/public"));

// Use Routes
app.use("/api/address", addressRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/merchant", merchantRoutes);
app.use("/api/customer", customerRoutes);
app.use("/api/product", productRoutes);
app.use("/api/product/search", productSearchRoutes);
app.use("/api/collection", collectionRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/orderproduct", orderProductRoutes);
app.use("/api/review", reviewRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/storage", s3Routes);
app.use("/api/department", departmentRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/email", emailRoutes);
app.use("/api/delivery", deliveryRoutes);
app.use("/api/brand", brandRoutes);
app.use("/api/chat/message", chatMessageRoutes);
app.use("/api/notification", notificationRoutes);
app.use("/api/super", superAdminRoutes);
app.use("/api/ticket", ticketRoutes);
app.use("/api/enquiry", enquiryRoutes);
app.use("/api/coupon", couponRoutes);
app.use("/api/export", exportRoutes);
app.use("/api/offertag", offerTagRoutes);
app.use("/api/page", pageRoutes);
app.use("/api/settings", systemSettingsRoutes);
app.use("/api/blog/post", blogPostRoutes);
app.use("/api/blog/category", blogCategoryRoutes);
app.use("/api/report", reportRoutes);
app.use("/api/api", apiRoutes);
app.use("/api/routine", routineRoutes);

const listEndpoints = require("express-list-endpoints");
const { emailSchedular } = require("./controllers/emailController");
const {
  join_User,
  user_Disconnect,
  get_Users_By_Room,
} = require("./config/socketFunctions");
const ChatMessage = require("./models/chatMessageModel");
const ticketModel = require("./models/ticketModel");
const { isEmptyObj } = require("./utils/helpers");
listEndpoints(app).map((aa) => {
  console.log(aa.path, aa.methods);
});

//  --------------------------- SOCKET CHANNELS --------------------------

io.on("connection", (socket) => {
  socket.on("join", function ({ user, ticketId }) {
    join_User(socket.id, user, ticketId);

    const allusers = get_Users_By_Room(ticketId);

    socket.join(ticketId);
    // console.log(p_user.id + " Joined with " + p_user.email + " On " + ticketId);
    io.in(ticketId).emit("isOnline", allusers);
  });
  socket.on("typing", (data) => {
    socket.broadcast.to(data).emit("typing", { typing: true, id: data });
  });

  socket.on("isSeen", async (data) => {
    let ticket = await ticketModel
      .findOne({ _id: data.ticketId, "lastMessage.from": { $ne: data.to } })
      .select("lastMessage");
    if (!isEmptyObj(ticket)) {
      ticket.lastMessage.isSeen = true;
      ticket.save();
    }

    socket.broadcast.to(data.ticketId).emit("isSeen", data.id);

    // get createdAt fo update all messages before that message
    await ChatMessage.updateMany(
      { refrence: data.ticketId, isSeen: false, from: { $ne: data.to } },
      {
        $set: {
          isSeen: true,
        },
      }
    );
  });

  socket.on("assignedTicket", (data) => {
    socket.broadcast.to(data).emit("assignedTicket", data);
  });

  socket.on("notTyping", (data) => {
    socket.broadcast.to(data).emit("notTyping", { notTyping: true, id: data });
  });
  socket.on("closeTicket", async (data) => {
    await ticketModel.updateOne({ _id: data }, { $set: { status: "CLOSE" } });
    socket.broadcast.to(data).emit("closeTicket", data);
  });

  socket.on("disconnect", (reason) => {
    const p_user = user_Disconnect(socket.id);
    if (p_user) {
      const allusers = get_Users_By_Room(p_user.room);
      io.in(p_user.room).emit("isOnline", allusers);
    }

    // save last message in ticket when person is disconnected
  });
});

app.post("/api/zaitoon", (req, res) => {
  require("./apiMerchants/zaitoon").calledBySchedular();
});
// SOCKET USE INSTRUCTIONS
// const io = req.app.get("io");
// use this to use SOCKET in any controller
//  --------------------------- // SOCKET CHANNELS --------------------------

//  --------------------------- CRON JOBS --------------------------
cron.schedule("0 */2 * * *", () => {
  // require("./apiMerchants/wanan").calledBySchedular();
  // require("./apiMerchants/wwtech").calledBySchedular();
  // require("./apiMerchants/leam").calledBySchedular();
  console.log("running a task 2 hours");
});

cron.schedule("30 */1 * * *", () => {
  // require("./utils/facebookShopUtil").calledBySchedular();
  // require("./apiMerchants/evertrade").calledBySchedular();
  console.log("running a task 1 hour");
});

cron.schedule("0 */15 * * * *", () => {
  // require("./utils/facebookShopUtil").calledBySchedular();
  // require("./controllers/emailController").emailSchedular();
  console.log("running Email Schedular every 15 minutes");
});

httpServer.listen(PORT, () => console.log(`Server is Up on ${PORT}`));
