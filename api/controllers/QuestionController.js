/**
 * QuestionController
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

module.exports = {
  
	create: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with
    ({token: req.headers.authorization, "resource": "CREATE_QUESTION"})
    .intercept('tokenExpired', ()=>{
      return res.successResponse({code:"tokenExpired"}, 403, null, false, "Permission denied. Token Expired.");
    })
    .intercept('invalidToken', ()=>{
      return res.successResponse({code: "invalidToken"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({code: "dbError"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{
          let question = req.body;
          question.topics = question.topics.map(topic=>{return topic.id});
          question.askedIn = question.askedIn.map(exam=>{return exam.id});
          question.courses = question.courses.map(course=>{return course.id});
          question.subjects = question.subjects.map(subject=>{return subject.id});

          let mQuestion = await Question.create(question).fetch();
          return res.successResponse(mQuestion, 201, null, true, "Question created successfully");
      }catch(err){
        switch(err.code){
          case 'UsageError': return res.badRequest(err);
            break;
          case 'ValidationError': return res.successResponse({code: err.code}, 400, null, false, err.message);
            break;
          case 'E_UNIQUE': return res.successResponse({msg: "Unique constraint voilated"}, 400, null, false, "Unique constraint voilated");
          default: {
            throw err;
          }
        }
      }
    }else{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }
  },

  /**
   * `ClassroomSyllabusController.update()`
   */
  update: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "resource": "UPDATE_QUESTION"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{
        let question = req.body;
        question.topics = question.topics.map(topic=>{return topic.id});
        question.askedIn = question.askedIn.map(exam=>{return exam.id});
        question.courses = question.courses.map(course=>{return course.id});
        question.subjects = question.subjects.map(subject=>{return subject.id});

        let mQuestion = await Question.updateOne({id: question.id}, question);
        return res.successResponse(mQuestion, 200, null, true, "Question updated successfully");
      }catch(err){
        switch(err){
          case 'UsageError': return res.badRequest(err);
            break;
          default: {
            throw err;
          }
        }
      }
    }else{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }
  },

  /**
   * `ClassroomSyllabusController.delete()`
   */
  delete: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "resource": "DELETE_QUESTION"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{
          let question = await Question.destroy({id: req.params.id}).fetch();
        return res.successResponse(question, 200, null, true, "Question deleted successfully");
      }catch(err){
        switch(err){
          case 'UsageError': return res.badRequest(err);
            break;
          default: {
            throw err;
          }
        }
      }
    }else{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }
  },

  myGet: async function (req, res) {
    if(req.query){
      var questions = await Question.find(req.query)
                      .populate("topics")
                      .populate("courses")
                      .populate("askedIn")
                      .populate("subjects");       
    }else{
      var questions = await Question.find()
                      .populate("topics")
                      .populate("courses")
                      .populate("askedIn")
                      .populate("subjects");      
    }
    return res.successResponse(questions, 200, null, true, '${questions.size()} questions are found.');
  },

  fetchFilteredList: async function(req,res){

    res.json(await Question.find({
      or: [
        {title: {contains: req.query.strQuery}},
        {description: {contains: req.query.strQuery}}
      ]          
    }).populate("topics").populate("askedIn").populate("subjects").populate("courses"));
    
  },

};

