/**
 * QuestionController
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

module.exports = {
  
	create: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with
    ({token: req.headers.authorization, "permission": "CREATE_QUESTION"})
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
      {token: req.headers.authorization, "permission": "UPDATE_QUESTION"})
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
      {token: req.headers.authorization, "permission": "DELETE_QUESTION"})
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

  getUnansweredQuestions: async function(req, res){
    payload = await sails.helpers.verifyJwt.with({token: req.headers.authorization})
              .intercept('invalidToken', ()=>'invalidToken')
              .intercept('tokenExpired', ()=>'tokenExpired');

    var userid = payload.uid;
    let answeredQuestions = await UserGuess.find(
      {id: {contains: userid}}
    );

    var questionsIds = answeredQuestions.map((guess)=>guess.id.split('_')[1]);
    let questions = await Question.find(
      {
        where: {id: {nin: questionsIds}},
        limit: req.query.limit, 
        skip: req.query.offset
      }
    ).sort('createdAt DESC');

    return res.successResponse(questions, 200, null, true, "Questions returned successfully");    
  },

  getRecentlyAddedQuestions: async function(req, res){
    let questions = await Question.find({limit: req.query.limit, skip: req.query.offset}).sort('createdAt DESC');
    return res.successResponse(questions, 200, null, true, "Questions returned successfully");    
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

  saveQuestionaire: async function(req, res){
    const isAuthorized = await sails.helpers.authorizeUser.with
    ({token: req.headers.authorization, "permission": "CREATE_QUESTION"})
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
          let questionIds = req.body.questionList.map((question)=> question.id);
          var response;
          var status = 201;
          if(req.body.id){
            response = await QuestionSet.updateOne({id: req.body.id},{
              title: req.body.title,
              totalMarks: req.body.totalMarks,
              questions: questionIds
            });
            status = 200;
          }else{
            response = await QuestionSet.create({
              title: req.body.title,
              totalMarks: req.body.totalMarks,
              questions: questionIds
            });
          }

          response = await QuestionSet.findOne({id: response.id}).populate("questions");
          return res.successResponse(response, status, null, true, "Question set created successfully");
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

  submitUserAnswers: async function(req, res) {
    payload = await sails.helpers.verifyJwt.with({token: req.headers.authorization})
              .intercept('invalidToken', ()=>'invalidToken')
              .intercept('tokenExpired', ()=>'tokenExpired');

    var userid = payload.uid;
    var userGuesses = req.body;

    let questionIds = [];
    let guessIds = [];

    for(var key in req.body){
      if(req.body.hasOwnProperty(key)){
        questionIds.push(key);
      }
    }

    let userGuess = await UserGuess.findOrCreate(
      {id: userid}, 
      {
        id: userid, 
        person: userid,
        totalScore:0, 
        totalMarksAttempted:0,
        totalCorrectAttempts:0, 
        totalFailedAttempts:0,
        totalAttempts: 0,
        questionList: []
      }
    );

    delete userGuess.updatedAt;
    delete userGuess.createdAt;

    let userQuestionList = userGuess.questionList;
    let questions = await Question.find({id: {in: questionIds}});

    var response = {
      totalMarksScoredInCurrentSession:0, 
      totalMarksOfCurrentSession: 0, 
      questions:[]
    };

    var cnt=0;

    for (var key in userGuesses) {
      var questionId = key;
      existingGuess = userQuestionList.filter((guess)=>questionId==guess.question)[0];
      var question = questions.filter((question)=>questionId==question.id)[0];

      var isGuessCorrect = await sails.helpers.compareArrays.with(
        {
          arr1: question.rightAnswer,
          arr2: userGuesses[key]
        }
      );

      var correctAttempts = 0;
      var failedAttempts = 0;

      const index = userQuestionList.findIndex((e)=> e.question === questionId);

      if (index==-1) {
        var data = {
          question: questionId,
          lastGuess: userGuesses[key],
        }
        isGuessCorrect? correctAttempts++ : failedAttempts++
        data.guesses = [userGuesses[key]];
        data.person = userid;
        data.question = questionId;
        data.correctAttempts = correctAttempts;
        data.failedAttempts = failedAttempts;
        data.totalAttempts = 1;
        userQuestionList.push(data);
      } else {
        var data = existingGuess;
        data.lastGuess = userGuesses[key]
        if (isGuessCorrect) {
          data.correctAttempts = existingGuess.correctAttempts ? 
                existingGuess.correctAttempts + 1: 1;
          /*data.failedAttempts = existingGuess.failedAttempts ? 
                existingGuess.failedAttempts : 0;*/
        } else {
          data.failedAttempts = existingGuess.failedAttempts ? 
                existingGuess.failedAttempts + 1 : 1;
          /*data.correctAttempts = existingGuess.correctAttempts ? 
                existingGuess.correctAttempts + 1: 1;*/
        }

        existingGuess.guesses?data.guesses.push(userGuesses[key]):data.guesses=[data.lastGuess];

        console.log(failedAttempts);
        data.totalAttempts++;
        userQuestionList[index] = data;
      }

      userGuess.questionList = userQuestionList;

      userGuess.totalMarksAttempted = userGuess.totalMarksAttempted + question.marks;
      isGuessCorrect? userGuess.totalCorrectAttempts++ : userGuess.totalFailedAttempts++;
      userGuess.totalAttempts++;

      response.questions[cnt] = question;
      response.questions[cnt].isGuessCorrect = isGuessCorrect;
      response.questions[cnt].guess = userGuesses[key];
      response.totalMarksScoredInCurrentSession = 
        isGuessCorrect ? response.totalMarksScoredInCurrentSession + question.marks:response.totalMarksScoredInCurrentSession;
      response.totalMarksOfCurrentSession = response.totalMarksOfCurrentSession + question.marks;
      cnt++;
    }
    userGuess.totalScore = userGuess.totalScore + response.totalMarksScoredInCurrentSession;
    await UserGuess.updateOne({id: userid}, userGuess);
    return res.successResponse(response, 200, null, false, "User response successfully registered");    
  },  

  submitAnswers: async function(req, res) {
    payload = await sails.helpers.verifyJwt.with({token: req.headers.authorization})
              .intercept('invalidToken', ()=>'invalidToken')
              .intercept('tokenExpired', ()=>'tokenExpired');

    var userid = payload.uid;
    var userGuesses = req.body;

    let questionIds = [];
    let guessIds = [];

    for(var key in req.body){
      if(req.body.hasOwnProperty(key)){
        questionIds.push(key);
        guessIds.push(`${userid}_${key}`);
      }
    }

    // let questionIds = userGuesses.map((userGuess)=>userGuess.question);
    // let guessIds = userGuesses.map((userGuess)=>`${userid}_${userGuess.question}`);

    let existingGuesses = await UserGuess.find({id: {in: guessIds}});
    let questions = await Question.find({id: {in: questionIds}});

    var response = {totalMarksScored:0, totalMarks: 0, questions:[]};

    var cnt=0;

    for (var key in userGuesses) {
      var questionId = key;
      var id = `${userid}_${key}`;
      var existingGuess = existingGuesses.filter((guess)=>id==guess.id)[0];
      var question = questions.filter((question)=>questionId==question.id)[0];
      var isGuessCorrect = await sails.helpers.compareArrays.with(
        {
          arr1: question.rightAnswer,
          arr2: userGuesses[key]
        }
      );

      var correctAttempts = 0;
      var failedAttempts = 0;

      
      if (existingGuess) {
        var data = existingGuess;
        data.lastGuess = userGuesses[key]
        if (isGuessCorrect) {
          correctAttempts = existingGuess.correctAttempts ? 
                existingGuess.correctAttempts + 1: 1;
        } else {
          failedAttempts = existingGuess.failedAttempts ? 
                failedAttempts + 1 : 1;
        }

        existingGuess.guesses?data.guesses.push(userGuesses[key]):data.guesses=[lastGuess];
        data.correctAttempts = correctAttempts;
        data.failedAttempts = failedAttempts;
        await UserGuess.updateOne({id:existingGuess.id}, data);
      } else {
        var data = {
          lastGuess: userGuesses[key],
        }
        isGuessCorrect? correctAttempts++ : failedAttempts++
        data.guesses = [userGuesses[key]];
        data.rightAnswer = question.rightAnswer;
        data.id = id;
        data.person = userid;
        data.question = questionId;
        data.correctAttempts = correctAttempts;
        data.failedAttempts = failedAttempts;
        await UserGuess.create(data).fetch();
      } 
      response.questions[cnt] = question;
      response.questions[cnt].isGuessCorrect = isGuessCorrect;
      response.questions[cnt].guess = userGuesses[key];
      response.totalMarksScored = 
        isGuessCorrect ? response.totalMarksScored + question.marks 
                       : response.totalMarksScored;
      response.totalMarks = response.totalMarks + question.marks;
      cnt++;
    }
    return res.successResponse(response, 200, null, false, "User response successfully registered");    
  },

  getUserQuizDetail: async function (req, res) {
    payload = await sails.helpers.verifyJwt.with({token: req.headers.authorization})
              .intercept('invalidToken', ()=>'invalidToken')
              .intercept('tokenExpired', ()=>'tokenExpired');

    var userid = payload.uid;
    await UserGuess.find();
  }
};

