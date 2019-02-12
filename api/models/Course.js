/**
 * Course.js
 *
 * @description :: A model definition.  Represents a database table/collection/etc.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {

  attributes: {
    name:{
        type: "string",
        required: true
    },
    shortName:{
        type: "string",
        required: true
    },
    boards:{
        collection: "Board",
        via: "courses"
    },
    subjects:{
        collection: "Subject",
        via: "courses"
    },
    schools:{
        collection: "School",
        via: "courses"
    },
    level:{
        type: "number",
        isInteger: true,
        defaultsTo:3
    }
  }
};

