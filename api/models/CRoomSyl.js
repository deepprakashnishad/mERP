/**
 * ClassroomSyllabus.js
 *
 * @description :: A model definition.  Represents a database table/collection/etc.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {

  attributes: {
    classroom:{
        model: "Classroom"
    },
    syllabus:{
        model: "Syllabus"
    },
    compTopics:{
        collection: "Topic"
    },
    remTopics:{
        collection: "Topic"
    },
    teacher:{
        model: "Teacher"
    },
    tCoverDet:{
        collection: "TCoverage"
    }
  },

};

