/**
 * BrandController
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

const fs = require('fs');

module.exports = {
  create: async function (req, res) {
    try{
        console.log(req.body);
        let sale = await Sale.create(req.body).fetch();
        console.log(sale);
        return res.successResponse(sale, 201, null, true, "Sale created successfully");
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
  },

  /**
   * `ClassroomSyllabusController.update()`
   */
  update: async function (req, res) {
    try{
        let sale = await Sale.updateOne({id: req.body.id}, req.body);
        return res.successResponse(sale, 200, null, true, "Sale updated successfully");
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

  /**
   * `ClassroomSyllabusController.delete()`
   */
  delete: async function (req, res) {
    try{
        let sale = await Sale.destroyOne({id: req.params.id});
        return res.successResponse(sale, 200, null, true, "Sale deleted successfully");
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

  /**
   * `ClassroomSyllabusController.get()`
   */
  get: async function (req, res) {
    if(req.query){
    var sales = await Sale.find(req.query);       
    }else{
      var sales = await Sale.find();      
    }
  return res.successResponse(sales, 200, null, true, '${sales.size()} sales are found.');
  }
};