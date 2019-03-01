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
        isIn: ["SINGLE_CORRECT", "MULTIPLE_CORRECT", "NO_OPTIONS", "YES_NO", "TRUE_FALSE"],
        defaultsTo:"SINLGE_CORRECT"
    },
    choices:{
        type: "json",
    },
    rightAnswer:{
        type: "json",
        required: true,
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
    courses:{
        collection: "Course"
    },
    subjects:{
        collection: "Subject"
    },
    askedIn:{
        collection: "exam",
        via:"questions"
    },
    solution: {
        type:"string",
    },
    solutionVideoLink:{
        type: "string"
    },
    solutionPdfLink:{
        type: "string"
    }
  },

  beforeCreate: async function (valuesToSet, proceed) {
        if(valuesToSet.questionType === "NO_OPTIONS"){
            return proceed();
        }else if(valuesToSet.rightAnswer.length>0 && valuesToSet.rightAnswer.every(
            val=>valuesToSet.choices.includes(val)
        )){
            return proceed();
        }else{
            var message;
            if(valuesToSet.rightAnswer.length==0){
                message = "No correct option provided";
            }
            else if(valuesToSet.rightAnswer.length==1){
                message = "Correct answer is not present in choices";
            }else{
                message = "All correct answers are not present in choices";
            }
            let err = await sails.helpers.modelError.with(
            {
                name:"Validation Error", 
                message:message,
                code: "ValidationError"
            });
            return proceed(err);
        }
  },
  beforeUpdate: async function (valuesToSet, proceed) {
        if(valuesToSet.questionType === "NO_OPTIONS"){
            return proceed();
        }else if(valuesToSet.rightAnswer.every(
            val=>valuesToSet.choices.includes(val)
        )){
            return proceed();
        }else{
            let err = await sails.helpers.modelError.with(
            {
                name:"Validation Error", 
                message:"Right answer is not present in choices",
                code: "ValidationError"
            });
            console.log(err);
            return proceed(err);    
        }
        
  },
};

