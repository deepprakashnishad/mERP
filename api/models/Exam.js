/**
 * Exam.js
 *
 * @description :: A model definition represents a database table/collection.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {

  attributes: {

    name:{
        type: "string",
        unique: true,
        required: true,
        minLength: 8
    },

    questions:{
    	collection: "Question",
    	via:"askedIn"
    }

  },

};

