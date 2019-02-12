/**
 * Teacher.js
 *
 * @description :: A model definition.  Represents a database table/collection/etc.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {

  attributes: {
    person:{
        model: "Person",
        required:true
    },
    qualification: {
        model: "Qualification",
        required: true
    },
    canTeachSyl:{
        collection: "Syllabus"
    },
    yearsOfTeachingExperience:{
        type: "number",
        required: true
    },
    totalWorkExperience:{
        type: "number",
        required: true
    }
  }
};

