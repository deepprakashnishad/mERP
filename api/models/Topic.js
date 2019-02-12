/**
 * Topic.js
 *
 * @description :: A model definition.  Represents a database table/collection/etc.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {

  attributes: {
    title:{
        type: "String",
        required: true
    },

    description:{
        type: "string"
    },

    questions:{
    	collection: "Question",
    	via: "topics"
    }
  }
};

