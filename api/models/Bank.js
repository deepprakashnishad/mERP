/**
 * Bank.js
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

        ifsc: {
            type: "string",
            unique: true,
            required: true
        },

        name: {
            type: "string",
            required: true
        },
        street:{
            type:"string"
        },
        city:{
            type: "string"
        },

        state:{
            type: "string"
        },
        country:{
            type: "string"
        },
        pincode:{
            type: "string"
        },
        mobile:{
            type: "string"
        },
        phone:{
            type: "string"
        },
        website:{
            type: "string"
        },
        email:{
            type: "string"
        },
    },

};

