// * ARCHIVO A COMPLETAR
import { Schema, model } from "mongoose";

const playlistSchema = new Schema(
  {
    // * name y visibility: ya implementados
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 3,
      maxlength: 100,
    },
    visibility: {
      type: String,
      enum: ["private", "public"],
      default: "private",
    },

    // TODO 1: cover: documento embebido 1:1. El campo cover es un objeto que contiene dos campos propios, cada uno con su definición:
    //   - color: String, obligatorio (`required`), valores permitidos (`enum`): ["red", "blue", "green", "black"].
    cover : {
      color :{
        type:String,
        required:true,
        enum :["red","blue","green","black"]
      }
    },
    //   - imageUrl: String, obligatorio (`required`).
    imagenUrl:{
      type:String,
      require:true,
    },

    // TODO 2: owner (ObjectId, obligatorio (`required`), referencia (`ref`) al modelo User).
    owner : {
      type:Schema.ObjectId,
      ref:"User",
      required:true,
    },

    // TODO 3: songs (array de ObjectId con referencia (`ref`) al modelo Song).
    song:[{type:Schema.ObjectId,ref:"Song"}]
  },
  { timestamps: true, versionKey: false },
);

const Playlist = model("Playlist", playlistSchema);

export default Playlist;
