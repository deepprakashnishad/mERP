/**
 * BankController
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

module.exports = {

  createPaymentTerm: async function (req, res) {
    const user = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "UPDATE_ACCOUNTS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(user){
      try{
        let paymentTerm={};
        paymentTerm.name = req.body.name;
        paymentTerm.description = req.body.description;
        paymentTerm.active = req.body.active;
        paymentTerm.terms = req.body.terms;
        paymentTerm.createdBy = user.id;
        let mPaymentTerm = await PaymentTerm.create(paymentTerm).fetch();
        return res.successResponse(mPaymentTerm, 201, null, true, "Payment term created successfully");

        /*var db = PaymentTerm.getDatastore().manager;
        var rawPaymentTermCollection = db.collection(Bank.tableName);
        var result = await rawPaymentTermCollection.replaceOne(
          {id: req.body.id},
          req.body,
          {upsert: true}
        );*/
        return res.successResponse(result, 200, null, true, "Bank details saved successfully");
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

  updatePaymentTerm: async function(req, res){
    const user = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "UPDATE_ACCOUNTS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(user){
      try{
        
        let paymentTerm={};
        paymentTerm.id = req.body.id;
        paymentTerm.name = req.body.name;
        paymentTerm.description = req.body.description;
        paymentTerm.active = req.body.active;
        paymentTerm.createdBy = req.body.createdBy;
        paymentTerm.createdAt = req.body.createdAt;
        paymentTerm.modifiedBy = user.id;
        paymentTerm.terms = req.body.terms;

        let mPaymentTerm = await PaymentTerm.updateOne({id: paymentTerm.id}, paymentTerm);
        return res.successResponse(mPaymentTerm, 200, null, true, "Payment term updated successfully");

        /*var db = PaymentTerm.getDatastore().manager;
        var rawPaymentTermCollection = db.collection(Bank.tableName);
        var result = await rawPaymentTermCollection.replaceOne(
          {id: req.body.id},
          req.body,
          {upsert: true}
        );
        return res.successResponse(result, 200, null, true, "Bank details saved successfully");*/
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
  deletePaymentTerm: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "DELETE_ACCOUNTS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      console.log(req.params);
      try{
        let paymentTerm = await PaymentTerm.destroyOne({id: req.params.id});
        return res.successResponse(paymentTerm, 200, null, true, "Payment term deleted successfully");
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

  getPaymentTerms: async function(req, res){
    try{
      let paymentTerms = await PaymentTerm.find(req.query);
      console.log(paymentTerms);
      return res.successResponse(paymentTerms, 200, null, true, "Payment term retrieved successfully");
    }catch(err){
      switch(err){
        case 'UsageError': return res.badRequest(err);
          break;
        default: {
          throw err;
        }
      }
    }
  },

  getBankAccounts: async function(req, res){
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "GET_BANK_ACCOUNT"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{
        let bankAccounts = await BankAccount.find(req.query);
        return res.successResponse(bankAccounts, 200, null, true, "Bank retrieved successfully");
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

  addAccount: async function(req, res){
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "ADD_BANK_ACCOUNT"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{ 
        var db = BankAccount.getDatastore().manager;
        var rawBankCollection = db.collection(BankAccount.tableName);
        var result = await rawBankCollection.replaceOne(
          {
            bank: req.body.bank, 
            accountUserType: req.body.accountUserType,
            accountUserId: req.body.accountUserId,
            accountNumber: req.body.accountNumber, 
          },
          req.body,
          {upsert: true}
        );
        return res.successResponse(result, 200, null, true, "Bank account saved successfully");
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

  getRecentlyAddedBanks: async function(req, res){
    let banks = await Bank.find({limit: req.query.limit, skip: req.query.offset}).sort('createdAt DESC');
    return res.successResponse(banks, 200, null, true, "Banks returned successfully");    
  },  

  fetchFilteredList: async function(req,res){
    res.json(await Bank.find({
      or: [
        {title: {contains: req.query.strQuery}},
        {description: {contains: req.query.strQuery}}
      ]          
    }));
    
  },
};

