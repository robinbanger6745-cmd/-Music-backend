const musicModel = require("../models/music.model");
const albumModel = require("../models/album.model");
const { uploadfile } = require("../services/storage.services");
const jwt = require("jsonwebtoken");

async function createMusic(req,res){
const {tittle} = req.body;
  if (!req.file) {
        return res.status(400).json({
            message: "music file required"
        });
    }

const result = await uploadfile(req.file.buffer.toString("base64"),req.file.originalname);
const music = await musicModel.create({
    uri:result.url,
    tittle,
    artist:req.user.id,

})
res.status(201).json({
    message:"music created successfully",
    music:{
        id : music._id,
        uri: music.uri,
        tittle: music.tittle,
        artist : music.artist,
    }
})
}


async function createAlbum(req,res){
  
    const {tittle,musics } = req.body;
    const album = await albumModel.create({
        tittle,
        artist : req.user.id,
        musics : musics,

    })
    res.status(201).json({
        message : "album created successfully",
        album: {
            id: album._id,
            tittle: album.tittle,
            artist:album.artist,
            music: album.music,
          }
    })



}


async function getAllMusics (req,res){

    const musics = await musicModel.find().limit(20).populate("artist")

    res.status(200).json({
        message:"musics are fetched successfully",
        musics : musics,
    })

}


async function getAllAlbums (req,res){
    const album = await albumModel.find().select("tittle artist ").populate("artist","username  email")

    res.status(200).json({
        message:"album are fetched successfully",
        albums : album,
    })
}


async function getAlbumById (req,res){
    const albumId = req.params.albumId;

    const album = await albumModel.findById(albumId).populate("artist", "username  email").populate("musics")


    return res.status(200).json({
        message: "Album fetched successfully",
        album : album,
    })

}
module.exports = { createMusic,createAlbum,getAllMusics ,getAllAlbums,getAlbumById};