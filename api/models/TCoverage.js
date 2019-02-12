/**
 * TopicCoverage.js
 *
 * @description :: A model definition.  Represents a database table/collection/etc.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {

  attributes: {
    teacher:{
        model: "Person"
    },
    coverageDateTime:{
        type: "String",
        required: true
    },
    avgRatingStar:{
        type: "number",
        defaultsTo: 5
    }
  },

};

