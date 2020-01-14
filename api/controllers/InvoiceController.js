module.exports = {
	createInvoice: async function (req, res) {
	    const user = await sails.helpers.authorizeUser.with(
	      {token: req.headers.authorization, "permission": "INVOICE"})
	    .intercept('invalidToken', ()=>{
	      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
	    }).intercept('dbError', ()=>{
	      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
	    });
	    if(user){
	      try{
	        let invoice=req.body;
	        invoice.createdBy = user.id;
	        let mInvoice = await Invoice.create(invoice).fetch();
	        return res.successResponse(mInvoice, 201, null, true, "Invoice created successfully");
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

	updateInvoice: async function(req, res){
	    const user = await sails.helpers.authorizeUser.with(
	      {token: req.headers.authorization, "permission": "INVOICE"})
	    .intercept('invalidToken', ()=>{
	      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
	    }).intercept('dbError', ()=>{
	      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
	    });
	    if(user){
	      try{
	        
	        let invoice=req.body;

	        let mInvoice = await Invoice.updateOne({id: invoice.id}, invoice);
	        return res.successResponse(mInvoice, 200, null, true, "Invoice updated successfully");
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
	getInvoices: async function (req, res) {
	    const isAuthorized = await sails.helpers.authorizeUser.with(
	      {token: req.headers.authorization, "permission": "INVOICE"})
	    .intercept('invalidToken', ()=>{
	      return res.successResponse({msg: "Permission denied"}, 403, null, false, "Permission denied");
	    }).intercept('dbError', ()=>{
	      return res.successResponse({msg: "Some database error occured"}, 500, null, false, "Some database error occured");
	    });
	    if(isAuthorized){
	      try{
	        let invoice = await Invoice.find(req.query.params);
	        return res.successResponse(invoice, 200, null, true, "Invoice deleted successfully");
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

	getMonthlySale: async function(req, res){
		var db = Invoice.getDatastore().manager;
		var invoices = db.collection(Invoice.tableName);

		invoices.aggregate(
			[
				{
					$project: {
						year: {
							$year: {$dateFromString: {"dateString": "$invoiceDate"}}
						},
						month: {
							$month: {$dateFromString: {"dateString": "$invoiceDate"}}
						},
						totalAmount: "$totalAmount",
						dueAmount: "$dueAmount"
					}
				},
				{
					$group:{
						_id: {$concat:[{$toString:'$year'}, '-', {$toString: '$month'}]},
						totalSaleAmount: { $sum: "$totalAmount" },
						totalDueAmount: { $sum: "$dueAmount" },
						count:{
							$sum: 1
						}
					}
				},
				{
					$sort:{
						_id: 1
					}
				}
			]
		).toArray((err, results)=>{
			if(err) return res.serverError(err);

			return res.ok(results);
		});


		/*rawCollection.find({}).toArray((err, results)=>{
			if(err) return res.serverError(err);

			return res.ok(results);
		})*/
	}
}