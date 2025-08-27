var Sequelize = require("sequelize");
const Op = Sequelize.Op;
const { Video } = require("../../models/index.js");

const fs = require("fs");

const createVideo = async (req, res) => {
  const { name, NewId, ServiceId, WorkId } = req.body;

  const foldername =
    NewId && NewId?.length > 0
      ? "news"
      : ServiceId && ServiceId?.length > 0
      ? "service"
      : WorkId && WorkId?.length > 0
      ? "work"
      : "";
  const files =
    req.files.img.constructor === Array ? req.files.img : [req.files.img];
  console.log("filessss>>>>>>", typeof files);
  console.log("files", files);

  let img = "";

  if (files?.length > 0) {
    img = await upl(files[0], foldername);
  }

  Video.create({
    name,
    src: img,
  })
    .then(async (data) => {
      res.json(data);
    })
    .catch((err) => {
      console.log(err);
      res.json("create Video:", err);
    });
};

const updateVideo = async (req, res) => {
  const { name, order, deleted, NewId, ServiceId, WorkId, id } = req.body;

  const foldername =
    NewId && NewId?.length > 0
      ? "news"
      : ServiceId && ServiceId?.length > 0
      ? "service"
      : WorkId && WorkId?.length > 0
      ? "work"
      : "";
  const files =
    req.files.img.constructor === Array ? req.files.img : [req.files.img];
  console.log("filessss>>>>>>", typeof files);
  console.log("files", files);

  let img = "";

  if (files?.length > 0) {
    img = await upl(files[0], foldername);
  }
  Video.update(
    {
      name:
        name && name?.length > 0 ? name : files?.length > 0 && files[0]?.name,
      src: img,
      order,
      deleted,
    },
    {
      where: { id: id },
    }
  )
    .then(async (data) => {
      res.json(data);
    })
    .catch((err) => {
      console.log(err);
      res.json("create Video:", err);
    });
};

const Destroy = async (req, res) => {
  const { id } = req.params;
  const data = await Video.findOne({ where: { id } });
  if (data) {
    Video.destroy({
      where: {
        id,
      },
    })
      .then(() => {
        res.json("destroyed!");
      })
      .catch((err) => {
        console.log(err);
        res.json({ err: err });
      });
  } else {
    res.json("Bu Id Boyuncha Video yok!");
  }
};

exports.createVideo = createVideo;
exports.updateVideo = updateVideo;
exports.Destroy = Destroy;
