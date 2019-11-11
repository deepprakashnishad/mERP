/**
 * Currency.js
 *
 * @description :: A model definition represents a database table/collection.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {

  attributes: {

    name:{
        type: "string",
        required: true,
    },

    symbol:{
        type: "string",
        required:true
    },

    rounding:{
        type: "number",
        required: true
    },

    active:{
        type: "boolean"
    },

    position:{
        type: "string",
        defaultsTo: "before"
    },

    country:{
        type: "string",
        required: true,
        unique: true
    }

  },

};

