const path = require("path");
const axios = require("axios");
const AWS = require("aws-sdk");
const sharp = require("sharp");
const multer = require("multer");
const multerS3 = require("multer-s3");
const { v4: uuidv4 } = require("uuid");
const { validationResult } = require("express-validator");
const crypto = require("crypto");
const stream = require("stream");

// importing keys
const keys = require("../config/keys");
const { bucket, region, storageId, storageKey, folderName } = keys.storage;

// S3 Configuration
let s3 = new AWS.S3({
  accessKeyId: storageId,
  secretAccessKey: storageKey,
  region: region,
});

// Multer Config
// var upload = multer({
//   storage: multerS3({
//     s3,
//     bucket,
//     metadata: function (req, file, cb) {
//       cb(null, { fieldName: file.fieldname });
//     },
//     key: function (req, file, cb) {
//       cb(null, req.randomName);
//     },
//   }),
// });
var upload = multer({
  storage: multerS3({
    s3,
    bucket,
    contentType: multerS3.AUTO_CONTENT_TYPE,
    metadata: function (req, file, cb) {
      cb(null, { fieldName: file.fieldname });
    },
    key: function (req, file, cb) {
      cb(null, folderName + "/" + req.randomName + path.extname(file.originalname));
    },
  }),
});

var multiUpload = multer({
  storage: multerS3({
    s3,
    bucket,
    contentType: multerS3.AUTO_CONTENT_TYPE,
    metadata: function (req, file, cb) {
      cb(null, { fieldName: file.fieldname });
    },
    key: function (req, file, cb) {
      let customFileName = crypto.randomBytes(12).toString("hex");
      cb(
        null,
        folderName + "/" + req.randomName + customFileName + path.extname(file.originalname)
      );
    },
  }),
}).array("photos", 5);

exports.uploadProductsImages = async (req, res) => {
  req.randomName = uuidv4();
  multiUpload(req, res, (error) => {
    console.log("files", req.files);
    if (error) {
      console.log("errors", error);
      res.status(500).json({
        status: "fail",
        error: error,
      });
    } else {
      // If File not found
      if (req.files === undefined) {
        console.log("msg: No File Selected!");
        res.status(500).json({
          msg: "failed to upload images",
        });
      } else {
        // If Success
        let fileArray = req.files;

        const images = [];
        let url,
          public_id,
          id = "";
        for (let i = 0; i < fileArray.length; i++) {
          url = fileArray[i].location;
          public_id = fileArray[i].key;
          id = i;
          images.push({ url, public_id, id });
        }

        return res.status(200).json(({ url, public_id, id } = images));
      }
    }
  });
};

var multiUploadCol = multer({
  storage: multerS3({
    s3,
    bucket,
    contentType: multerS3.AUTO_CONTENT_TYPE,
    metadata: function (req, file, cb) {
      cb(null, { fieldName: file.fieldname });
    },
    key: function (req, file, cb) {
      let customFileName = crypto.randomBytes(12).toString("hex");
      cb(
        null,
        folderName +
          "/collection/" +
          req.randomName +
          customFileName +
          path.extname(file.originalname)
      );
    },
  }),
}).array("photos", 5);

var multiUploadPages = multer({
  storage: multerS3({
    s3,
    bucket,
    contentType: multerS3.AUTO_CONTENT_TYPE,
    metadata: function (req, file, cb) {
      cb(null, { fieldName: file.fieldname });
    },
    key: function (req, file, cb) {
      let customFileName = crypto.randomBytes(12).toString("hex");
      cb(
        null,
        folderName + "/pages/" + req.randomName + customFileName + path.extname(file.originalname)
      );
    },
  }),
}).array("photos", 2);

exports.uploadCollectionImages = async (req, res) => {
  req.randomName = uuidv4();
  multiUploadCol(req, res, (error) => {
    console.log("files", req.files);
    if (error) {
      console.log("errors", error);
      res.status(500).json({
        status: "fail",
        error: error,
      });
    } else {
      // If File not found
      if (req.files === undefined) {
        console.log("msg: No File Selected!");
        res.status(500).json({
          msg: "failed to upload images",
        });
      } else {
        // If Success
        let fileArray = req.files;

        const images = [];
        let url,
          public_id,
          id = "";
        for (let i = 0; i < fileArray.length; i++) {
          url = fileArray[i].location;
          public_id = fileArray[i].key;
          id = i;
          images.push({ url, public_id, id });
        }

        return res.status(200).json(({ url, public_id, id } = images));
      }
    }
  });
};

exports.uploadPageImages = async (req, res) => {
  req.randomName = uuidv4();
  multiUploadPages(req, res, (error) => {
    console.log("files", req.files);
    if (error) {
      console.log("errors", error);
      res.status(500).json({
        status: "fail",
        error: error,
      });
    } else {
      // If File not found
      if (req.files === undefined) {
        console.log("msg: No File Selected!");
        res.status(500).json({
          msg: "failed to upload images",
        });
      } else {
        // If Success
        let fileArray = req.files;

        const images = [];
        let url,
          public_id,
          id = "";
        for (let i = 0; i < fileArray.length; i++) {
          url = fileArray[i].location;
          public_id = fileArray[i].key;
          id = i;
          images.push({ url, public_id, id });
        }

        return res.status(200).json(({ url, public_id, id } = images));
      }
    }
  });
};

// Single file upload settings
const singleFileUpload = upload.single("image");

exports.uploadImage = async (req, res) => {
  req.randomName = uuidv4();

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    singleFileUpload(req, res, function (err) {
      if (err instanceof multer.MulterError) {
        console.log(err);
      } else if (err) {
        console.log(err);
      }
      res.json({
        public_id: req.file.key,
        url: req.file.location,
      });
    });
  } catch (error) {
    console.error(error);
  }
};
// Single file upload settings
// const singleFileUpload = upload.single("image");

// exports.uploadImage = async (req, res) => {
//   req.randomName = uuidv4();
//   let url = `https://${bucket}.s3-${region}.amazonaws.com/${req.randomName}`;

//   try {
//     // Validation
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).json(errors.array()[0]);
//     }
//     singleFileUpload(req, res, function (err) {
//       if (err instanceof multer.MulterError) {
//         console.log(err);
//       } else if (err) {
//         console.log(err);
//       }
//       res.json({
//         public_id: req.randomName,
//         url,
//       });
//     });
//   } catch (error) {
//     console.log(error);
//   }
// };

const uploadFileToS3 = (req, res, url) => {
  let randomName = uuidv4();
  let myUrl = `https://${bucket}.s3-${region}.amazonaws.com/${randomName}`;

  return axios
    .get(url, { responseType: "arraybuffer", responseEncoding: "binary" })
    .then((response) => {
      const params = {
        ContentType: response.headers["content-type"],
        ContentLength: response.data.length.toString(),
        Bucket: bucket,
        Body: response.data,
        Key: randomName,
      };
      s3.putObject(params).promise();
      return res.json({
        public_id: randomName,
        url: myUrl,
      });
    });
};

exports.customUploadFileToS3 = async (url) => {
  try {
    let randomName = uuidv4();
    let myUrl = `https://${bucket}.s3-${region}.amazonaws.com/${folderName}/${randomName}`;
    const response = await axios.get(url, {
      responseType: "arraybuffer",
      timeout: 300000,
    });

    let compressedImage = await sharp(Buffer.from(response.data, "utf-8"))
      .resize({
        fit: sharp.fit.contain,
        height: 1000,
        withoutEnlargement: true,
      })
      .jpeg({ quality: 90 })
      .toBuffer();

    const params = {
      ContentType: "image/jpeg",
      ContentLength: compressedImage.length.toString(),
      Bucket: bucket,
      Body: compressedImage,
      Key: `${folderName}/` + randomName,
    };
    s3.putObject(params).promise();
    return {
      public_id: `${folderName}/` + randomName,
      url: myUrl,
    };
  } catch (error) {
    console.log("error while uploading url : " + url);
    return {
      public_id: null,
      url: null,
    };
  }
};

exports.copyImagesPageVersion = async (url, pageName, version) => {
  try {
    const { data } = await axios.get(url, {
      responseType: "arraybuffer",
      timeout: 300000,
    });
    let fileName = url.includes(version) ? url.split(`${version}/`)[1] : url.split("pages/")[1];

    let myUrl = `https://${bucket}.s3-${region}.amazonaws.com/${folderName}/pages/${pageName}/${version}/${fileName}`;

    const params = {
      ContentType: "image/jpeg",
      ContentLength: data.length.toString(),
      Bucket: bucket,
      Body: data,
      Key: `${folderName}/pages/${pageName}/${version}/` + fileName,
    };
    s3.putObject(params).promise();
    return {
      public_id: `${folderName}/pages/${pageName}/${version}/` + fileName,
      url: myUrl,
    };
  } catch (error) {
    console.log("error while uploading url : " + url);
    return {
      public_id: null,
      url: null,
    };
  }
};

exports.pdfBufferToS3 = async (buffer) => {
  // console.log(buffer);

  try {
    let randomName = uuidv4();
    let myUrl = `https://${bucket}.s3-${region}.amazonaws.com/${folderName}/invoices/${randomName}.pdf`;
    console.log(myUrl);

    const params = {
      ContentType: "application/pdf",
      Bucket: bucket,
      Body: Buffer.from(buffer, "base64"),
      Key: `${folderName}/invoices/` + randomName + ".pdf",
    };
    s3.putObject(params).promise();
    return {
      public_id: `${folderName}/invoices/` + randomName + ".pdf",
      url: myUrl,
    };
  } catch (error) {
    console.error(error);
    return {
      public_id: null,
      url: null,
    };
  }
};

exports.bufferUploadToS3 = async (req, res) => {
  let { location } = req.params;
  let { buffer } = req.body;
  const base64String = buffer.replace(/^data:application\/\w+;base64,/, "");
  const buff = new Buffer(base64String, "base64");

  try {
    let randomName = uuidv4();
    let myUrl = `https://${bucket}.s3-${region}.amazonaws.com/${folderName}/${location}/${randomName}.pdf`;

    const params = {
      ContentType: "application/pdf",
      Bucket: bucket,
      Body: Buffer.from(buff, "base64"),
      Key: `${folderName}/${location}/` + randomName + ".pdf",
    };
    console.log(buffer);
    await s3.putObject(params).promise();

    res.json(myUrl);
  } catch (error) {
    console.error(error);
    return {
      public_id: null,
      url: null,
    };
  }
};
exports.downNup = async (req, res) => {
  // Usage of uploadFileToS3
  try {
    let abc = await uploadFileToS3(req, res, "https://picsum.photos/200/300");
    if (abc) {
      console.log(abc.data);
    }
  } catch (error) {
    console.log(error);
  }
};

exports.remove = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    await s3
      .deleteObject({
        Key: req.body.public_id,
        Bucket: bucket,
      })
      .promise();
    res.json({ message: "image Deleted" });
  } catch (error) {
    console.log(error);
  }
};

exports.customRemove = async (public_id) => {
  try {
    await s3
      .deleteObject({
        Key: public_id,
        Bucket: bucket,
      })
      .promise();
  } catch (error) {
    console.log(error);
  }
};

exports.removeMultipleImages = async (keys) => {
  try {
    if (keys.length > 1000) {
      let a, j;
      for (a = 0, j = keys.length; a < j; a += 999) {
        let keysChunk = keys.slice(a, a + 999);
        let objects = keysChunk.map((key) => ({ Key: key }));

        await s3
          .deleteObjects({
            Bucket: bucket,
            Delete: { Objects: objects },
          })
          .promise();
        console.log(a);
      }
    } else {
      const objects = keys.map((key) => ({ Key: key }));

      await s3
        .deleteObjects({
          Bucket: bucket,
          Delete: { Objects: objects },
        })
        .promise();
    }
  } catch (error) {
    console.error(error);
  }
};

exports.uploadFromStream = function () {
  let randomName = uuidv4();
  let myUrl = `https://${bucket}.s3-${region}.amazonaws.com/${folderName}/${randomName}.jpg`;
  const pass = new stream.PassThrough();

  const params = {
    ContentType: "image/jpeg",
    // ContentLength: response.data.length.toString(),
    Bucket: bucket,
    Body: pass,
    Key: `${folderName}/` + randomName + ".jpg",
  };

  return {
    writeStream: pass,
    promise: s3
      .upload(params, function (err, data) {
        console.log(err, data);
      })
      .promise(),
    public_id: randomName + ".jpg",
    url: myUrl,
  };
};

// const uploadFileToS3 = (req,res,url) => {
//   let randomName = uuidv4();
//   let myUrl = `https://${bucket}.s3-${region}.amazonaws.com/${randomName}.jpg`;
//   return axios
//     .get(url, { responseType: "arraybuffer", responseEncoding: "binary" })
//     .then((response) => {
//       const params = {
//         ContentType: response.headers["content-type"],
//         ContentLength: response.data.length.toString(),
//         Bucket: bucket,
//         Body: response.data,
//         Key: randomName + ".jpg",
//       };
//       s3.putObject(params).promise();
//       return res.json({
//         public_id: randomName+".jpg",
//         url:myUrl
//       })
//     });
// };
