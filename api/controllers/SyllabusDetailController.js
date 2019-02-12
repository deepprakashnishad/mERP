/**
 * SyllabusDetailController
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

module.exports = {
  

  /**
   * `SyllabusDetailController.create()`
   */
  create: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with
    ({token: req.headers.authorization, "resource": "UPDATE_SYLLABUS"})
    .intercept('tokenExpired', ()=>{
      return res.successResponse({code:"tokenExpired", msg: "Permission denied. Token Expired"}, 403, null, false, "Permission denied");
    })
    .intercept('invalidToken', ()=>{
      return res.successResponse({code: "invalidToken"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({code: "databaseError"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{
          let sylDetail = {};
          sylDetail.description = req.body.description;
          sylDetail.hasSubTopic = req.body.hasSubTopic;
          sylDetail.level = req.body.level;
          sylDetail.order = req.body.order;
          sylDetail.hoursAllocated = req.body.totalHours;
          sylDetail.marksWeightage = req.body.totalMarks;
          sylDetail.syllabus = req.body.syllabusId;
          sylDetail.parent = req.body.parentId;
          
          sylDetail.topics = [];
          for (var i = 0; i <req.body.topics.length; i++) {
            sylDetail.topics.push(req.body.topics[i].id);
          }

          let syllabusDetail = await SylDetail.create(sylDetail).fetch();
          syllabusDetail = await SylDetail
              .findOne({id: syllabusDetail.id}).populate('topics').populate('children');
          return res.successResponse(syllabusDetail, 201, null, true, "Syllabus node created successfully");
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
   * `SyllabusDetailController.update()`
   */
  update: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "resource": "UPDATE_SYLLABUS"})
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
        let sylDetail = {};
          sylDetail.description = req.body.description;
          sylDetail.hasSubTopic = req.body.hasSubTopic;
          sylDetail.level = req.body.level;
          sylDetail.order = req.body.order;
          sylDetail.hoursAllocated = req.body.totalHours;
          sylDetail.marksWeightage = req.body.totalMarks;
          sylDetail.syllabus = req.body.syllabusId;
          sylDetail.parent = req.body.parentId;
          sylDetail.id = req.body.id;
          
          sylDetail.topics = [];
          for (var i = 0; i <req.body.topics.length; i++) {
            sylDetail.topics.push(req.body.topics[i].id);
          }
        sylDetail = await SylDetail.updateOne({id: sylDetail.id}).set(sylDetail);

        return res.successResponse(sylDetail, 200, null, true, "Syllabus node updated successfully");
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

  reorder: async function(req,res){
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "resource": "UPDATE_SYLLABUS"})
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
          let sylDetail1 = await SylDetail.updateOne({id: req.body.id1}).set({order: req.body.order1});
          let sylDetail2 = await SylDetail.updateOne({id: req.body.id2}).set({order: req.body.order2});

        return res.successResponse(
          {"sylDetail1":sylDetail1,"sylDetail2":sylDetail2}, 200, null, true, 
          "Syllabus node updated successfully");
        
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
   * `SyllabusDetailController.delete()`
   */
  delete: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "resource": "UPDATE_SYLLABUS"})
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
          let syllabusDetail = await SylDetail.destroyOne({id: req.params.id});
        return res.successResponse(syllabusDetail, 200, null, true, "Syllabus node deleted successfully");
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

  levelUpgrade: async function(req, res){
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "resource": "UPDATE_SYLLABUS"})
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
          let syllabus = await Syllabus.findOne({id: req.body.syllabus}).populate('sylDetail');
          let node = req.body;
          let parentNode = await SylDetail.findOne({id: node.parent}).populate('children');
          var resultNode;
          if(node.children.length > 0){
            await sails.helpers.updateTreeNodeLevel(node);
          }
          if(parentNode.parent !== null){
            let grandParent = await SylDetail.findOne({id: parentNode.parent}).populate('children');  
            await SylDetail.updateOne({id: node.id})
              .set({level: node.level-1, order: grandParent.children.length});
            await SylDetail.addToCollection(grandParent.id, "children").members([node.id]);
            await SylDetail.removeFromCollection(parentNode.id, "children").members([node.id]);
            resultNode = await SylDetail
                      .findOne({id: grandParent.id}).populate('children').populate('topics');
          }else{
            syllabus = await Syllabus.findOne({id: node.syllabus}).populate('sylDetail');
            resultNode = await SylDetail.updateOne({id: node.id})
                    .set({level: 0, order: syllabus.sylDetail.length});

            await SylDetail.removeFromCollection(parentNode.id, "children").members([node.id]);
          }
          resultNode = await sails.helpers.fetchCompleteSyllabus(resultNode);
          return res.successResponse(resultNode, 200, null, true, "Syllabus node level upgraded successfully");        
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
   * `SyllabusDetailController.get()`
   */
  get: async function (req, res) {
    if(req.query){
      var syllabusDetail = await SylDetail.find(req.query).populate('topics').populate('children');       
    }
    return res.successResponse(syllabus, 200, null, true, '${syllabuss.size()} syllabus node               are found.');
  },

  /**
   * `SyllabusDetailController.list()`
   */
  list: async function (req, res) {
    return res.json({msg: this.dummy()});
  },

  dummy: async function () {
    return 'test'
  }
};

