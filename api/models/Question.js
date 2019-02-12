/**
 * Question.js
 *
 * @description :: A model definition represents a database table/collection.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {

  attributes: {

    title:{
        type: "string"
    },
    description:{
        type:"string",
        required: true,
        minLength: 10
    },
    questionType:{
        type: "string",
        isIn: ["SINLGE_CORRECT", "MULTIPLE_CORRECT", "NO_OPTIONS"],
        defaultsTo:"SINLGE_CORRECT"
    },
    choices:{
        type: "string",
    },
    rightAnswer:{
        type: "string",
        required: true,
        minLength:1
    },
    topics:{
        collection: "Topic",
        via: "questions"
    },
    difficultyLevel:{
        type: "number",
        min:1,
        max:10,
        defaultsTo:3
    },
    askedIn:{
        collection: "exam",
        via:"questions"
    },
    solutionVideoLink:{
        type: "string"
    },
    solutionPdfLink:{
        type: "string"
    }
  },
};

