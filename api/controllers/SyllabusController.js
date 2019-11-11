/**
 * SyllabusController
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

module.exports = {
  create: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with
    ({token: req.headers.authorization, "permission": "CREATE_SYLLABUS"})
    .intercept('tokenExpired', ()=>{
      return res.successResponse({code:"tokenExpired"}, 403, null, false, "Permission denied. Token Expired.");
    })
    .intercept('invalidToken', ()=>{
      return res.successResponse({code: "invalidToken"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({code: "databaseError"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{
          let syllabus = await Syllabus.create(req.body).fetch();
          return res.successResponse(syllabus, 201, null, true, "Syllabus created successfully");
      }catch(err){
        switch(err.code){
          case 'UsageError': return res.badRequest(err);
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
      {token: req.headers.authorization, "permission": "UPDATE_SYLLABUS"})
    .intercept('tokenExpired', ()=>{
      return res.successResponse({code:"tokenExpired"}, 403, null, false, "Permission denied. Token Expired.");
    })
    .intercept('invalidToken', ()=>{
      return res.successResponse({code: "invalidToken"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({code: "databaseError"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{
        let syllabus = await Syllabus.updateOne({id: req.body.id}, req.body);
        return res.successResponse(syllabus, 200, null, true, "Syllabus updated successfully");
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
      {token: req.headers.authorization, "permission": "DELETE_SYLLABUS"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{
          let syllabus = await Syllabus.destroy({id: req.params.id}).fetch();
        return res.successResponse(syllabus, 200, null, true, "Syllabus deleted successfully");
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

  get: async function (req, res) {
    if(req.query){
      var syllabus = await Syllabus.find(req.query)
        .populate("board").populate('course').populate('subject').populate('sylDetail');       
    }else{
      var syllabus = await Syllabus.find()
        .populate("board").populate('course').populate('subject').populate('sylDetail');      
    }
    
    return res.successResponse(syllabus, 200, null, true, '${syllabuss.size()} syllabuss are found.');
  },

  getCompleteSyllabusTree: async function(req, res){
    var syllabus = await Syllabus.findOne(req.query)
        .populate("board").populate('course').populate('subject')
        .populate('sylDetail', {where: {level: 0}, sort: 'order ASC'});
    for (var i = syllabus.sylDetail.length - 1; i >= 0; i--) {
      syllabus.sylDetail[i] = await sails.helpers.fetchCompleteSyllabus(syllabus.sylDetail[i]);
    }
    return res.successResponse(syllabus, 200, null, true, 'Syllabus tree fetched successfully.');
  },

  updateSyllabusDetail: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "UPDATE_SYLLABUS"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });

    if(isAuthorized){

      await Syllabus.replaceCollection(req.body.syllabusId, req.body.collectionName, req.body.collectionIds);
      let board = await Board.find({id: req.body.boardId}).populate("courses")
      return res.successResponse(board, 200, null, true, "Board updated successfully");      
    }else{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, sails.config.constants.err_res.permission_denied);      
    }

  }
};

