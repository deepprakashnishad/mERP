/**
 * PersonController
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

module.exports = {
  

  /**
   * `PersonController.create()`
   */
  create: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with
    ({token: req.headers.authorization, "permission": "CREATE_PERSON"})
    .tolerate(()=>false)
    .intercept('tokenExpired', ()=>{
      return res.successResponse({code:"tokenExpired"}, 403, null, false, "Permission denied. Token Expired.");
    })
    .intercept('invalidToken', ()=>{
      return res.successResponse({code: "invalidToken"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({code: "dbError"}, 500, null, false, "Some database error occured");
    });;

    if (isAuthorized) {
      if(req.body.role===undefined || req.body.role===null){
        req.body.role="GUEST";
      }
      var person = await Person.create({name:req.body.name, 
      mobile: req.body.mobile, email: req.body.email})
      .intercept('E_UNIQUE', ()=>'emailAlreadyInUse')
      .intercept('UsageError', (err)=>{return "Invalid user";}).fetch();  
      var role = await Role.findOne({name: req.body.role}).populate("permissions");
      await Person.update({id: person.id}, {role: role.id});

      var permissionIds = [];
      for (var i = 0; i <role.permissions.length; i++) {
        permissionIds[i] = role.permissions[i].id;
      }
      await Person.addToCollection(person.id, "permissions").members(permissionIds);
      person = await Person.findOne({id: person.id}).populate("permissions").populate("role");

    } else {
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }
    if(person){
      return res.successResponse(person, 201, null, true, "Person with role ${req.body.role} created successfully");
    }else{
      return res.successResponse({msg: "Failed to create person"}, 400, null, false, "Failed to create person.");
    }
  },

  /**
   * `PersonController.update()`
   */
  update: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with
    ({token: req.headers.authorization, "permission": "UPDATE_PERSON"})
    .intercept('tokenExpired', ()=>{
      return res.successResponse({code:"tokenExpired"}, 403, null, false, "Permission denied. Token Expired.");
    })
    .intercept('invalidToken', ()=>{
      return res.successResponse({code: "invalidToken"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({code: "dbError"}, 500, null, false, "Some database error occured");
    });
    payload = await sails.helpers.verifyJwt.with({token: req.headers.authorization})
    .tolerate(()=>{});

    if (payload && (isAuthorized || payload.id === req.body.id)) {

      var person = await Person.updateOne({id: req.body.id}, {name:req.body.name, 
      mobile: req.body.mobile, email: req.body.email, status: req.body.status, role: req.body.role.id})
      .intercept('E_UNIQUE', ()=>{
        return res.successResponse({msg: "Failed to update person"}, 400, null, false, "Failed to update person.");
      })
      .intercept('UsageError', (err)=>{
        return res.successResponse({msg: "Failed to update person"}, 400, null, false, "Failed to update person.");
      });  
    } else {
        return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");    
    }
    return res.successResponse(person, 200, null, true, "Person with role ${req.body.role} created successfully");
  },

  /**
   * `PersonController.delete()`
   */
  delete: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with
    ({token: req.headers.authorization, "permission": "DELETE_PERSON"})
    .intercept(()=>{return false});
    
    payload = await sails.helpers.verifyJwt.with({token: req.headers.authorization}).tolerate(()=>{});
    // return res.json({"payload":payload, "id":req.params.id, "isAuthorized":isAuthorized});
    if (payload && (isAuthorized || payload.id == req.params.id)) {
      var person = await Person.destroy({id: req.params.id})
      .intercept('UsageError', (err)=>{
        return res.successResponse({msg: "Failed to delete person"}, 400, null, false, "Failed to delete person.");
      }).fetch();  
    } else {
        return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");    
    }
    return res.successResponse(person, 200, null, true, "Person with role ${req.body.role} deleted successfully");    
  },

  /**
   * `PersonController.get()`
   */
  get: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, permission: "GET_PERSON"})
      .intercept('tokenExpired', ()=>{
      return res.successResponse({code:"tokenExpired"}, 403, null, false, "Permission denied. Token Expired.");
    })
    .intercept('invalidToken', ()=>{
      return res.successResponse({code: "invalidToken"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({code: "dbError"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      if(req.query){
        res.json(await Person.find(req.query).populate("permissions").populate("role"));
      }else{
        res.json(await Person.find().populate("permissions").populate("role"));
      }
    }else if(req.headers.authorization){
      const payload = await sails.helpers.verifyJwt.with({"token": req.headers.authorization})
      .intercept('invalidToken', ()=>{
            return res.successResponse({msg: "Permission denied 1"}, 403, null, false, "Permission denied 1");
          });
      return res.json(payload);
      if(payload)
        res.json(await Person.findOne({id: payload.id}).populate("permissions").populate("role"));
    }else{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }
  },

  fetchFilteredList: async function(req,res){
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, permission: "GET_PERSON"})
      .intercept('tokenExpired', ()=>{
      return res.successResponse({code:"tokenExpired"}, 403, null, false, "Permission denied. Token Expired.");
    })
    .intercept('invalidToken', ()=>{
      return res.successResponse({code: "invalidToken"}, 403, null, false, "Permission denied. Invalid Token");
    }).intercept('dbError', (result)=>{
      return res.successResponse({code: "dbError"}, 500, null, false, "Database Error");
    });
    if(isAuthorized){
      var db = Person.getDatastore().manager;
      var rawCollection = db.collection(Person.tableName);
      var result=rawCollection.aggregate(
      {
        $match: {
          $or: [
            {name: {'$regex': req.query.strQuery, '$options':'i'}},
            {email: {'$regex': req.query.strQuery, '$options':'i'}},
            {mobile: {'$regex': req.query.strQuery, '$options':'i'}}
          ]
        }
      }, 
      {
        $lookup: {
          from : "role",
          localField: "role",
          foreignField: "_id",
          as: "roleObj"
        }
      }).toArray(async function (err, results) {
      console.log(results);        
        if (err) {
          return res.serverError(err);
        }
        var mResults = await sails.helpers.renameIdField.with({inputArr: results})
                  .intercept('error', ()=>{
                    res.serverError("Error in helper");
                  });
        /*results = results.map(ele=>{
          ele['id'] = ele['_id'];
          delete ele['_id'];
          return ele;
        });*/
        return res.ok(mResults);
      });
    }else if(req.headers.authorization){
      const payload = await sails.helpers.verifyJwt.with({"token": req.headers.authorization})
      .intercept('invalidToken', ()=>{
            return res.successResponse({msg: "Permission denied 1"}, 403, null, false, "Permission denied 1");
          });
      return res.json(payload);
      if(payload)
        res.json(await Person.findOne({id: payload.id}).populate("permissions").populate("role"));
    }else{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }
  },

  assignPermissionToPerson: async function(req, res){
    const isAuthorized = await sails.helpers.authorizeUser
    .with({token: req.headers.authorization, "permission": "ASSIGN_PERMISSION_TO_USER"})
    .intercept('tokenExpired', ()=>{
      return res.successResponse({code:"tokenExpired"}, 403, null, false, "Permission denied. Token Expired.");
    })
    .intercept('invalidToken', ()=>{
      return res.successResponse({code: "invalidToken"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({code: "dbError"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      await Person.addToCollection(req.body.personid, "permissions").members(req.body.permissions);
      var person = await Person.findOne({id: req.body.personid}).populate("permissions");
      return res.successResponse(person, 200, null, true, "Role assigned successResponse");      
    }else{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied"); 
    }
  },
  
  removePermissionFromPerson: async function(req, res){
    const isAuthorized = await sails.helpers.authorizeUser
    .with({token: req.headers.authorization, "permission": "REMOVE_PERMISSION_FROM_USER"})
    .intercept('tokenExpired', ()=>{
      return res.successResponse({code:"tokenExpired"}, 403, null, false, "Permission denied. Token Expired.");
    })
    .intercept('invalidToken', ()=>{
      return res.successResponse({code: "invalidToken"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({code: "dbError"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      await Person.removeFromCollection(req.body.personid, "permissions").members(req.body.permissions);
      var person = await Person.findOne({id: req.body.personid}).populate("permissions");
      return res.successResponse(person, 200, null, true, "Role removed successResponse");      
    }else{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }
  },

  updatePermissions: async function(req, res){
    const isAuthorized = await sails.helpers.authorizeUser
    .with({token: req.headers.authorization, "permission": "REMOVE_PERMISSION_FROM_USER"})
    .intercept('tokenExpired', ()=>{
      return res.successResponse({code:"tokenExpired"}, 403, null, false, "Permission denied. Token Expired.");
    })
    .intercept('invalidToken', ()=>{
      return res.successResponse({code: "invalidToken"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({code: "dbError"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      let permissionIds = [];
      for(let i=0; i< req.body.permissions.length;i++){
        permissionIds.push(req.body.permissions[i].id);
      }
      await Person.replaceCollection(req.body.id, "permissions").members(permissionIds);
      var person = await Person.findOne({id: req.body.id}).populate("permissions").populate("role");
      return res.successResponse(person, 200, null, true, "Person updated successfully");
    }else{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }
  },

  createTeam: async function (req, res) {
    const user = await sails.helpers.authorizeUser.with
    ({token: req.headers.authorization, "permission": "TEAM_EDITOR"})
    .tolerate(()=>false)
    .intercept('tokenExpired', ()=>{
      return res.successResponse({code:"tokenExpired"}, 403, null, false, "Permission denied. Token Expired.");
    })
    .intercept('invalidToken', ()=>{
      return res.successResponse({code: "invalidToken"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({code: "dbError"}, 500, null, false, "Some database error occured");
    });;

    if (user) {
      let team = {};
      team = req.body;
      team.createdBy = user.id;
      var resTeam = await Team.create(team).fetch();  
      return res.successResponse(resTeam, 201, null, true, `Team ${resTeam.name} created successfully`);

    } else {
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }
  },

  /**
   * `PersonController.update()`
   */
  updateTeam: async function (req, res) {
    const user = await sails.helpers.authorizeUser.with
    ({token: req.headers.authorization, "permission": "TEAM_EDITOR"})
    .intercept('tokenExpired', ()=>{
      return res.successResponse({code:"tokenExpired"}, 403, null, false, "Permission denied. Token Expired.");
    })
    .intercept('invalidToken', ()=>{
      return res.successResponse({code: "invalidToken"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({code: "dbError"}, 500, null, false, "Some database error occured");
    });
    
    if (user) {
      let team = req.body;
      team.modifiedBy = user.id;
      var resTeam = await Team.updateOne({id: req.body.id}, req.body);
      return res.successResponse(resTeam, 200, null, true, `Team ${resTeam.name} updated successfully`);
    } else {
        return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");    
    }
  },

  /**
   * `PersonController.delete()`
   */
  deleteTeam: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with
    ({token: req.headers.authorization, "permission": "TEAM_EDITOR"})
    .intercept(()=>{return false});
    
    if (isAuthorized) {
      var team = await Team.destroyOne({id: req.params.id})
      .intercept('UsageError', (err)=>{
        return res.successResponse({msg: "Failed to delete person"}, 400, null, false, "Failed to delete person.");
      });  
    } else {
        return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");    
    }
    return res.successResponse(team, 200, null, true, `Team ${team.name} deleted successfully`);    
  },

  /**
   * `PersonController.get()`
   */
  getTeams: async function (req, res) {
    if(req.query){
      res.json(await Team.find(req.query));
    }else{
      res.json(await Team.find());
    }
  },

  fetchFilteredTeamList: async function(req,res){
    var db = Team.getDatastore().manager;
    var rawCollection = db.collection(Team.tableName);
    var result=rawCollection.find({name: {'$regex': req.query.strQuery, '$options':'i'}}).toArray(function (err, results) {
      if (err) return res.serverError(err);
      return res.ok(results);
    });
  },
};

