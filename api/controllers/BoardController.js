/**
 * BoardController
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

module.exports = {
  create: async function (req, res) {
  	const isAuthorized = await sails.helpers.authorizeUser.with
    ({token: req.headers.authorization, "resource": "CREATE_BOARD"})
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
	      	let board = await Board.create(req.body).fetch();
	    	  return res.successResponse(board, 201, null, true, "Board created successfully");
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

  update: async function (req, res) {
  	const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "resource": "UPDATE_BOARD"})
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
		    let board = await Board.update({id: req.body.id}, req.body).fetch();
		    return res.successResponse(board, 200, null, true, "Board updated successfully");
	    }catch(err){
	  		switch(err.code){
	  			case 'E_INVALID_CRITERIA': return res.successResponse({msg:"invalid_criteria"}, 400,
                null, false, sails.config.constants.err_res.invalid_criteria);
	  				break;
          case 'E_UNIQUE': {
            const msg = `A record already exists with same value for field ${err.attrNames[0]}`
            return res.successResponse({msg:"no_match"}, 400, 
                null, false, sails.config.constants.getError("unique_rule_violation",msg));
            break;
          } 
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
      {token: req.headers.authorization, "resource": "DELETE_BOARD"})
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
	      	let board = await Board.destroy({id: req.params.id}).fetch();
	    	return res.successResponse(board, 200, null, true, "Board deleted successfully");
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
      return res.successResponse({msg: "Permission denied"}, 403, null, false, sails.config.constants.err_res.permission_denied);
    }
  },

  get: async function (req, res) {
   	if(req.query){
		var boards = await Board.find(req.query).populate("courses").populate("subjects");   		
   	}else{
   		var boards = await Board.find().populate("courses").populate("subjects");   		
   	}
	  return res.successResponse(boards, 200, null, true, '${boards.size()} boards are found.');
  },

  addCollection: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "resource": "UPDATE_BOARD"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      let board = await Board.addCollection(req.body.boardId, req.body.collectionName, req.body.collectionIds).fetch();
      return res.successResponse(board, 200, null, true, "Board updated successfully");      
    }else{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, sails.config.constants.err_res.permission_denied);      
    }
  },

  replaceCollection: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "resource": "UPDATE_BOARD"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      await Board.replaceCollection(req.body.boardId, req.body.collectionName, req.body.collectionIds);
      let board = await Board.find({id: req.body.boardId}).populate("courses")
      return res.successResponse(board, 200, null, true, "Board updated successfully");      
    }else{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, sails.config.constants.err_res.permission_denied);      
    }
  }
};

