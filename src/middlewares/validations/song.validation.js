// * ARCHIVO A COMPLETAR
// * Imports ya resueltos
import { body, param } from "express-validator";
import Song from "../../models/mongoose/song.model.js";

export const createSongValidation = [
  body("title")// TODO 1: de 2 a 100 caracteres (`isLength`) y único (`custom` con una consulta a la base).
  .isLength({min:2,max:100})
  .custom(async (value) => {
      const song = await Song.findOne({ title: value });
      if (song) {
        throw new Error("Ya existe una canción con ese título");
      }
      return true;
    }),
  

  body("artist") // TODO 2: de 2 a 50 caracteres (`isLength`).
  .trim()
  .notEmpty()
  .withMessage("el artista debe tener entre 2 y 50 caracteres ")
];

export const songIdValidation = [
  param("id") // TODO 3: ID de MongoDB válido (`isMongoId`).
  .isMongoId().withMessage("el ID de la cancion no es valido"),
];
