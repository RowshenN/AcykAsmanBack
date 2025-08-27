const upl = (img, folder) => {
  let date = new Date().toDateString();
  let img_direction = `./uploads/${folder}/` + date + `${img.name}`;
  fs.writeFile(img_direction, img.data, function (err) {
    console.log(err);
  });

  return img_direction;
};

exports.upl = upl;
