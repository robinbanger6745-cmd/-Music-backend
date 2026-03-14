const ImageKit = require("imagekit");

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

const uploadfile = async (file, fileName) => {
    return await imagekit.upload({
        file: file,       // base64
        fileName: fileName,
    });
};

module.exports = {uploadfile};