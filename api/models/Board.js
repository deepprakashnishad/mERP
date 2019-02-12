/**
 * Board.js
 *
 * @description :: A model definition.  Represents a database table/collection/etc.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {

  attributes: {
    name:{
        type: "string",
        required: true,
        unique: true
    },
    shortName:{
        type: "string",
        required: true
    },
    courses:{
        collection: "Course",
        via: "boards"
    },
    subjects:{
        collection: "Subject",
        via: "boards"
    },
    schools:{
        collection: "School",
        via: "board"
    },
    syllabuses:{
        collection: "Syllabus",
        via: "board"
    }
  }
};

