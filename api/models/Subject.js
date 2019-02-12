/**
 * Subject.js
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
    courses:{
        collection: "Course",
        via: "subjects"
    },
    boards:{
        collection: "Board",
        via: "subjects"
    },
    schools:{
        collection: "School"
    }
  },
};

