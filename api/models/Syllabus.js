/**
 * Syllabus.js
 *
 * @description :: A model definition.  Represents a database table/collection/etc.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {

  attributes: {
    board:{
        model: "Board"
    },
    course:{
        model: "Course"
    },
    subject:{
        model: "Subject"
    },
    sylDetail:{
        collection: "SylDetail",
        via: "syllabus"
    },
    totalMarks:{
        type: "number",
        isInteger: true,
        defaultsTo: 100
    },
    totalHours:{
        type: "number",
        isInteger: true
    }
  }
};

