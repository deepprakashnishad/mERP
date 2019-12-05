/**
 * Partner.js
 *
 * @description :: A model definition represents a database table/collection.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {

  attributes: {

    id:{
        type: "string",
        columnName: "_id"
    },

    name: {
        type: "string",
        required: true
    },

    partnerType:{
        type: "string",
        defaultsTo:"Company"
    },
    city: {
        type: "string"
    },
    country: {
        type: "string"
    },
    email: {
        type: "string"
    },
    fax: {
        type: "string"
    },
    language: {
        type: "string"
    },
    mobile: {
        type: "string"
    },
    phone: {
        type: "string"
    },
    pincode: {
        type: "string"
    },
    state: {
        type: "string"
    },
    street1: {
        type: "string"
    },
    street2: {
        type: "string"
    },
    tags: {
        type: "string"
    },
    website: {
        type: "string"
    },
    isCustomer: {
        type: "boolean"
    },
    isSupplier: {
        type: "boolean"
    },
    purchasePaymentTermId: {
        type: "string"
    },
    salesPaymentTermId: {
        type: "string"
    },
  },
};

