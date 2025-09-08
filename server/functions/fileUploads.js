const fs = require("fs"); // <-- ADD THIS
const path = require("path"); // optional but safer for paths

const upl = (img, folder) => {
  let date = new Date().toDateString();
  const dir = `./uploads/${folder}/`;

  // make folder if it doesn't exist
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  let img_direction = path.join(dir, date + img.name);

  fs.writeFile(img_direction, img.data, function (err) {
    if (err) console.log(err);
  });

  return img_direction;
};

exports.upl = upl;
