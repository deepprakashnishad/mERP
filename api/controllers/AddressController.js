/**
 * AddressController
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

module.exports = {
  
	create: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with
    ({token: req.headers.authorization, "permission": "CREATE_ADDRESS"})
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
          let address = req.body;

          let mAddress = await Address.create(address).fetch();
          return res.successResponse(mAddress, 201, null, true, "Address created successfully");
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

  update: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "UPDATE_ADDRESS"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{
        let address = req.body;
        
        let mAddress = await Address.updateOne({id: address.id}, address);
        return res.successResponse(mAddress, 200, null, true, "Address updated successfully");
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
      {token: req.headers.authorization, "permission": "DELETE_ADDRESS"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{
        let address = await Address.destroy({id: req.params.id}).fetch();
        return res.successResponse(address, 200, null, true, "Address deleted successfully");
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

  get: async function(req, res){
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "GET_ADDRESS"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{
        let address = await Address.find(req.query);
        return res.successResponse(address, 200, null, true, "Address retrieved successfully");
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

  getRecentlyAddedAddresss: async function(req, res){
    let addresss = await Address.find({limit: req.query.limit, skip: req.query.offset}).sort('createdAt DESC');
    return res.successResponse(addresss, 200, null, true, "Addresss returned successfully");    
  },  

  fetchFilteredList: async function(req,res){
    res.json(await Address.find({
      or: [
        {title: {contains: req.query.strQuery}},
        {description: {contains: req.query.strQuery}}
      ]          
    }));  
  },

  createCountry: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with
    ({token: req.headers.authorization, "permission": "MODIFY_ADDRESS_CONFIG"})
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
          let country = req.body;

          let mCountry = await Country.create(country).fetch();
          return res.successResponse(mCountry, 201, null, true, "Country created successfully");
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

  updateCountry: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "MODIFY_ADDRESS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{
        let country = req.body;
        
        let mCountry = await Country.updateOne({id: country.id}, country);
        return res.successResponse(mCountry, 200, null, true, "Address updated successfully");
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
  deleteCountry: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "MODIFY_ADDRESS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{
        let country = await Country.destroy({id: req.params.id}).fetch();
        return res.successResponse(country, 200, null, true, "Address deleted successfully");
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

  getCountries: async function(req, res){
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "MODIFY_ADDRESS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{
        let country = await Country.find(req.query);
        return res.successResponse(country, 200, null, true, "Address retrieved successfully");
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

  createCountryGroup: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with
    ({token: req.headers.authorization, "permission": "MODIFY_ADDRESS_CONFIG"})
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
          let countryGroup = req.body;

          let mCountryGroup = await CountryGroup.create(countryGroup).fetch();
          return res.successResponse(mCountryGroup, 201, null, true, "CountryGroup created successfully");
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

  updateCountryGroup: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "MODIFY_ADDRESS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{
        let countryGroup = req.body;
        
        let mCountryGroup = await CountryGroup.updateOne({id: countryGroup.id}, countryGroup);
        return res.successResponse(mCountryGroup, 200, null, true, "Address updated successfully");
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
  deleteCountryGroup: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "MODIFY_ADDRESS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{
        let countryGroup = await CountryGroup.destroy({id: req.params.id}).fetch();
        return res.successResponse(countryGroup, 200, null, true, "Address deleted successfully");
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

  getCountryGroup: async function(req, res){
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "MODIFY_ADDRESS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{
        let countryGroup = await CountryGroup.find(req.query);
        return res.successResponse(countryGroup, 200, null, true, "Address retrieved successfully");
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
};