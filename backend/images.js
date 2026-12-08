const axios = require("axios");
const sharp = require("sharp");
const AWS = require("aws-sdk");

const Product = require("./models/productModel");
const keys = require("./config/keys");
const { bucket, region, storageId, storageKey, folderName } = keys.storage;

// S3 Configuration
let s3 = new AWS.S3({
  accessKeyId: storageId,
  secretAccessKey: storageKey,
  region: region,
});

exports.calledBySchedular = async (req, res) => {
  const { merchant } = req.query;
  console.log("Started image update operation.");

  console.log(merchant);
  const products = await Product.find({ merchant }).select("images");
  //   const products = await Product.find({ _id: "60712d6546d0eb352657b973" }).select("images");

  console.log(products.length);

  let a = 0;
  for (let product of products) {
    for (let image of product.images) {
      try {
        const response = await axios.get(image.url, {
          responseType: "arraybuffer",
          timeout: 10000,
        });
        const buffer = Buffer.from(response.data, "utf-8");

        let output = await sharp(buffer)
          .resize({
            fit: sharp.fit.contain,
            height: 1000,
            withoutEnlargement: true,
          })
          .jpeg({ quality: 90 })
          .toBuffer();

        const params = {
          ContentType: "image/jpeg",
          ContentLength: output.length.toString(),
          Bucket: bucket,
          Body: output,
          Key: image.public_id,
        };
        s3.putObject(params).promise();
      } catch (error) {
        continue;
      }
    }
    a++;
    console.log(a);
  }

  return res.status(200).send("Done");
};
