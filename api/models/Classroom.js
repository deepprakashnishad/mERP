/**
 * Classroom.js
 *
 * @description :: A model definition.  Represents a database table/collection/etc.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {

  attributes: {
    title:{
        type: "string",
        required: true
    },
    classTeacher:{
        model: "Teacher",
        required: true
    },
    school:{
        model: "School",
        required: true
    },
    course:{
        model: "Course",
        required: true
    },
    cRoomSyl:{
        collection: "CRoomSyl",
        via: "classroom"
    }
  },
};

