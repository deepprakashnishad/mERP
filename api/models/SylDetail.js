/**
 * SyllabusDetail.js
 *
 * @description :: A model definition.  Represents a database table/collection/etc.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {

  attributes: {
    topics:{
        collection: "Topic"
    },
    hasSubTopic:{
        type: "boolean",
        defaultsTo: false
    },
    order:{
        type: "number",
        isInteger: true
    },
    level:{
        type: "number",
        isInteger: true
    },
    marksWeightage:{
        type: "number",
        isInteger: true
    },
    hoursAllocated:{
        type: "number",
        isInteger: true
    },
    parent:{
        model: "SylDetail",
    },
    children:{
        collection: "SylDetail",
        via: "parent"
    },
    syllabus:{
        model: "Syllabus"
    },
    description:{
        type: "String"
    }
  },

};

