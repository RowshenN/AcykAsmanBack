const express = require("express");
// const { verify } = require("crypto");
const Func = require("../functions/functions");
const sequelize = require("../../config/db");
const router = express.Router();
const jwt = require("jsonwebtoken");
const cache = require("../../config/node-cache");
const path = require("path");

// Controllers
const AdminControllers = require("../controller/adminController");
const AboutControllers = require("../controller/aboutController");
const BannerControllers = require("../controller/bannerController");
const ContactControllers = require("../controller/contactController");
const ImagesControllers = require("../controller/imagesController");
const NewsControllers = require("../controller/newsController");
const ServiceControllers = require("../controller/serviceController");
const SubscribeControllers = require("../controller/subscribeController");
const VideoControllers = require("../controller/videosController");
const WorksControllers = require("../controller/worksController");

// For Token

const verifyToken = async (req, res, next) => {
  const bearerHeader =
    req.headers["authorization"] || req.headers["Authorization"];
  if (typeof bearerHeader !== "undefined") {
    const bearer = bearerHeader.split(" ");
    const bearerToken = bearer[1];

    jwt?.verify(bearerToken, Func.Secret(), (err, authData) => {
      if (err) {
        res.json("err");
        console.log(err);
      } else {
        req.id = authData.id;
      }
    });
    next();
  } else {
    res.send("<center><h2>This link was not found! :(</h2></center>");
  }
};

// // Routes

// Admin Routes
router.get(
  "/admin/all",
  // verifyToken,
  cache.get,
  AdminControllers.getAll,
  cache.set
);
router.get(
  "/admin/:id",
  verifyToken,
  cache.get,
  AdminControllers.getOne,
  cache.set
);

router.post("/admin/create", AdminControllers.create);
router.post("/admin/login", AdminControllers.login);
router.patch("/admin/update", verifyToken, AdminControllers.update);
router.patch("/admin/disActive/:id", verifyToken, AdminControllers.disActive);
router.patch("/admin/active/:id", verifyToken, AdminControllers.Active);
router.patch("/admin/delete/:id", verifyToken, AdminControllers.Delete);
router.delete("/admin/destroy/:id", verifyToken, AdminControllers.Destroy);

//   About Routes
router.get("/about/all", cache.get, AboutControllers.getAll, cache.set);
router.get("/about/:id", cache.get, AboutControllers.getOne, cache.set);
router.post("/about/create", verifyToken, AboutControllers.create);
router.patch("/about/update", verifyToken, AboutControllers.update);
router.patch("/about/delete/:id", verifyToken, AboutControllers.Delete);
router.patch("/about/unDelete/:id", verifyToken, AboutControllers.unDelete);
router.delete("/about/destroy/:id", verifyToken, AboutControllers.Destroy);

// Banner Routes
router.get("/banner/all", cache.get, BannerControllers.getAll, cache.set);
router.get("/banner/:id", cache.get, BannerControllers.getOne, cache.set);
router.post("/banner/create", verifyToken, BannerControllers.create);
router.patch("/banner/update", verifyToken, BannerControllers.update);
router.delete("/banner/destroy/:id", verifyToken, BannerControllers.Destroy);

// Contact  Routes

router.get("/contact/all", cache.get, ContactControllers.getAll, cache.set);
router.get("/contact/:id", cache.get, ContactControllers.getOne, cache.set);
router.post("/contact/create", verifyToken, ContactControllers.create);
router.patch("/contact/update", verifyToken, ContactControllers.update);
router.delete("/contact/destroy/:id", verifyToken, ContactControllers.Destroy);

// Images   Routes
router.post("/img/create", verifyToken, ImagesControllers.createImg);
router.patch("/img/update", verifyToken, ImagesControllers.updateImg);
router.delete("/img/destroy/:id", verifyToken, ImagesControllers.Destroy);

// Videos   Routes
router.post("/video/create", verifyToken, VideoControllers.createVideo);
router.patch("/video/update", verifyToken, VideoControllers.updateVideo);
router.delete("/video/destroy/:id", verifyToken, VideoControllers.Destroy);

// News Rotes
router.get("/news/all", cache.get, NewsControllers.getAll, cache.set);
router.get("/news/:id", cache.get, NewsControllers.getOne, cache.set);
router.post("/news/create", NewsControllers.create);
router.patch("/news/update", verifyToken, NewsControllers.update);
router.delete("/news/delete/:id", verifyToken, NewsControllers.Delete);
router.delete("/news/undelete/:id", verifyToken, NewsControllers.unDelete);
router.delete("/news/destroy/:id", verifyToken, NewsControllers.Destroy);

// Service Rotes
router.get("/service/all", cache.get, ServiceControllers.getAll, cache.set);
router.get("/service/:id", cache.get, ServiceControllers.getOne, cache.set);
router.post("/service/create", ServiceControllers.create);
router.patch("/service/update", verifyToken, ServiceControllers.update);
router.delete("/service/delete/:id", verifyToken, ServiceControllers.Delete);
router.delete(
  "/service/undelete/:id",
  verifyToken,
  ServiceControllers.unDelete
);
router.delete("/service/destroy/:id", verifyToken, ServiceControllers.Destroy);

// Works Rotes
router.get("/works/all", cache.get, WorksControllers.getAll, cache.set);
router.get("/works/:id", cache.get, WorksControllers.getOne, cache.set);
router.post("/works/create", WorksControllers.create);
router.patch("/works/update", verifyToken, WorksControllers.update);
router.delete("/works/delete/:id", verifyToken, WorksControllers.Delete);
router.delete("/works/undelete/:id", verifyToken, WorksControllers.unDelete);
router.delete("/works/destroy/:id", verifyToken, WorksControllers.Destroy);

// Subscribes Rotes
router.get("/subscribe/all", cache.get, SubscribeControllers.getAll, cache.set);
router.post("/subscribe/sendToPerson", SubscribeControllers.sendToPerson);
router.post("/subscribe/sendToPeople", SubscribeControllers.sendToPeople);
router.get("/subscribe/:id", cache.get, SubscribeControllers.getOne, cache.set);
router.post("/subscribe/create", SubscribeControllers.create);
router.patch("/subscribe/update", verifyToken, SubscribeControllers.update);
router.delete(
  "/subscribe/destroy/:id",
  verifyToken,
  SubscribeControllers.Destroy
);

module.exports = router;
