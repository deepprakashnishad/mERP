var ObjectId = require('mongodb').ObjectID;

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

  createTax: async function (req, res) {
    const user = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "UPDATE_ACCOUNTS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(user){
      try{
        let tax={};
        tax.name = req.body.name;
        tax.scope = req.body.scope;
        tax.createdBy = user.id;
        let mTax = await Tax.create(tax).fetch();
        return res.successResponse(mTax, 201, null, true, "Tax created successfully");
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

  updateTax: async function(req, res){
    const user = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "UPDATE_ACCOUNTS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(user){
      try{
        
        let tax = req.body;

        let mTax = await Tax.updateOne({id: tax.id}, tax);
        return res.successResponse(mTax, 200, null, true, "Payment term updated successfully");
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
  deleteTax: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "UPDATE_ACCOUNTS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{
        let tax = await Tax.destroyOne({id: req.params.id});
        return res.successResponse(tax, 200, null, true, "Payment term deleted successfully");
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

  getTaxes: async function(req, res){
    try{
      let taxes = await Tax.find(req.query);
      return res.successResponse(taxes, 200, null, true, "Payment term retrieved successfully");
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

  createTaxAccount: async function (req, res) {
    const user = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "UPDATE_ACCOUNTS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(user){
      try{
        let tax=req.body;
        tax.createdBy = user.id;
        let resTax = await TaxAccount.create(tax).fetch();
        return res.successResponse(resTax, 201, null, true, "Tax created successfully");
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

  updateTaxAccount: async function(req, res){
    const user = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "UPDATE_ACCOUNTS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(user){
      try{
        
        let taxAccount=req.body;

        let mTaxAccount = await TaxAccount.updateOne({id: taxAccount.id}, taxAccount);
        return res.successResponse(mTaxAccount, 200, null, true, "Tax Account updated successfully");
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
  deleteTaxAccount: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "UPDATE_ACCOUNTS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{
        let taxAccount = await TaxAccount.destroyOne({id: req.params.id});
        return res.successResponse(taxAccount, 200, null, true, "Tax Account deleted successfully");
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

  getTaxAccounts: async function(req, res){
    try{
      let taxAccounts = await TaxAccount.find(req.query);
      return res.successResponse(taxAccounts, 200, null, true, "Tax accounts retrieved successfully");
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

  createTaxGroup: async function (req, res) {
    const user = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "UPDATE_ACCOUNTS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(user){
      try{
        let taxGroup=req.body;
        taxGroup.createdBy = user.id;
        let resTaxGroup = await TaxGroup.create(taxGroup).fetch();
        return res.successResponse(resTaxGroup, 201, null, true, "Tax created successfully");
      }catch(err){
        switch(err){
          case 'UsageError': return res.errResponse({msg: "Internal server error"}, 400);
          default: {
            return res.serverError({msg: "Internal server error"});
          }
        }
      }
    }else{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }
  },

  updateTaxGroup: async function(req, res){
    const user = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "UPDATE_ACCOUNTS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(user){
      try{
        
        let taxGroup=req.body;

        let mTaxGroup = await TaxAccount.updateOne({id: taxGroup.id}, taxGroup);
        return res.successResponse(mTaxGroup, 200, null, true, "Tax Account Group updated successfully");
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
  deleteTaxGroup: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "UPDATE_ACCOUNTS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{
        let taxGroup = await TaxAccount.destroyOne({id: req.params.id});
        return res.successResponse(taxGroup, 200, null, true, "Tax Group deleted successfully");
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

  getTaxGroups: async function(req, res){
    try{
      let taxGroups = await TaxGroup.find(req.query);
      return res.successResponse(taxGroups, 200, null, true, "Tax groups retrieved successfully");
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

  createFiscalPosition: async function (req, res) {
    const user = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "UPDATE_ACCOUNTS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(user){
      try{
        let fiscalPosition=req.body;
        fiscalPosition.createdBy = user.id;
        let resFiscalPosition = await FiscalPosition.create(fiscalPosition).fetch();
        return res.successResponse(resFiscalPosition, 201, null, true, "Tax created successfully");
      }catch(err){
        switch(err){
          case 'UsageError': return res.errResponse({msg: "Internal server error"}, 400);
          default: {
            return res.serverError({msg: "Internal server error"});
          }
        }
      }
    }else{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }
  },

  updateFiscalPosition: async function(req, res){
    const user = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "UPDATE_ACCOUNTS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(user){
      try{
        
        let fiscalPosition=req.body;

        let mFiscalPosition = await FiscalPosition.updateOne({id: fiscalPosition.id}, fiscalPosition);
        return res.successResponse(mFiscalPosition, 200, null, true, "Tax Account Group updated successfully");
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
  deleteFiscalPosition: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "UPDATE_ACCOUNTS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{
        let fiscalPosition = await FiscalPosition.destroyOne({id: req.params.id});
        return res.successResponse(fiscalPosition, 200, null, true, "Fiscal Position deleted successfully");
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

  getFiscalPositions: async function(req, res){
    try{
      let fiscalPositions = await FiscalPosition.find(req.query);
      return res.successResponse(fiscalPositions, 200, null, true, "Tax groups retrieved successfully");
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

  getTaxAccountsByIds: async function(req, res){
    var arrTaxAccountIdMap = req.body;
    var taxAccountIds=[];
    var arrTaxAccountMap = [];
    arrTaxAccountIdMap.every(ele=>{
      if(taxAccountIds.indexOf(ele.taxAccountId)===-1){
        taxAccountIds.push(ele.taxAccountId);
      }
      if(taxAccountIds.indexOf(ele.taxAccountToApplyId)===-1){
        taxAccountIds.push(ele.taxAccountToApplyId); 
      }
    });
    var taxAccounts = await TaxAccount.find({
      id: {in: taxAccountIds}
    });

    arrTaxAccountIdMap.every(ele=>{
      var tempTaxAccount = taxAccounts.find(taxAccount=>taxAccount.id===ele.taxAccountId);
      var tempTaxAccountToApply = taxAccounts.find(taxAccount=> taxAccount.id===ele.taxAccountToApplyId);
      arrTaxAccountMap.push({taxAccount: tempTaxAccount, taxAccountToApply: tempTaxAccountToApply});
    });
    res.ok(arrTaxAccountMap);
  },

  getTaxesByIds: async function(req, res){
    var arrTaxIdMap = req.body;
    var taxIds=[];
    var arrTaxMap = [];
    arrTaxIdMap.every(ele=>{
      if(taxIds.indexOf(ele.taxId)===-1){
        taxIds.push(ele.taxId);
      }
      if(taxIds.indexOf(ele.taxToApplyId)===-1){
        taxIds.push(ele.taxToApplyId); 
      }
    });
    var taxes = await Tax.find({
      id: {in: taxIds}
    });

    arrTaxIdMap.every(ele=>{
      var tempTax = taxes.find(tax=>tax.id===ele.taxId);
      var tempTaxToApply = taxes.find(tax=> tax.id===ele.taxToApplyId);
      arrTaxMap.push({tax: tempTax, taxToApply: tempTaxToApply});
    });
    res.ok(arrTaxMap);
  },

  getFiscalPositionById: async function(req, res){
    var db = FiscalPosition.getDatastore().manager;
    var rawCollection = db.collection(FiscalPosition.tableName);
    rawCollection.aggregate([
      {
        "$match":{"_id": new ObjectId(req.query.id)}
      },
      {
        "$unwind":{
          path: "$arrTaxMap"
        }
      },
      {
        "$lookup":{
          "from": "$arrTaxMap",
          "localField":"arrTaxMap.taxAccountId",
          "foreignField": "_id",
          "as": "arrTaxMapObject"
        }
      }
    ]).toArray(function (err, results) {
      if (err) return res.serverError(err);
      console.log(results);
      results = results.map(ele=>{
        ele['id'] = ele['_id'];
        delete ele['_id'];
        return ele;
      });
      return res.ok(results);
    });
  },

  createJournal: async function (req, res) {
    const user = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "UPDATE_ACCOUNTS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(user){
      try{
        let journal=req.body;
        journal.createdBy = user.id;
        let resJournal = await Journal.create(journal).fetch();
        return res.successResponse(resJournal, 201, null, true, "Tax created successfully");
      }catch(err){
        switch(err){
          case 'UsageError': return res.errResponse({msg: "Internal server error"}, 400);
          default: {
            return res.serverError({msg: "Internal server error"});
          }
        }
      }
    }else{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }
  },

  updateJournal: async function(req, res){
    const user = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "UPDATE_ACCOUNTS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(user){
      try{
        
        let journal=req.body;

        let mJournal = await Journal.updateOne({id: journal.id}, journal);
        return res.successResponse(mJournal, 200, null, true, "Tax Account Group updated successfully");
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
  deleteJournal: async function (req, res) {
    const isAuthorized = await sails.helpers.authorizeUser.with(
      {token: req.headers.authorization, "permission": "UPDATE_ACCOUNTS_CONFIG"})
    .intercept('invalidToken', ()=>{
      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
    }).intercept('dbError', ()=>{
      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
    });
    if(isAuthorized){
      try{
        let journal = await Journal.destroyOne({id: req.params.id});
        return res.successResponse(journal, 200, null, true, "Fiscal Position deleted successfully");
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

  getJournals: async function(req, res){
    try{
      let journals = await Journal.find(req.query);
      return res.successResponse(journals, 200, null, true, "Tax groups retrieved successfully");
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
};

