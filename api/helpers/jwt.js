module.exports = {


  friendlyName: 'Jwt',


  description: 'Jwt something.',


  inputs: {
    payload:{
      type: "ref",
      required: true
    },
    algorithm:{
      type:"string",
      "defaultsTo": "HS256",
    },
    iss:{
      type: "string",
      defaultsTo: "academymaster@firebase.com"
    },
    sub:{
      type: "string",
      defaultsTo: "academymaster@firebase.com"
    },
    aud:{
      type: "string",
      defaultsTo: "https://identitytoolkit.googleapis.com/google.identity.identitytoolkit.v1.IdentityToolkit"
    },
    secretKey:{
      type:"string",
      defaultsTo: sails.config.models.dataEncryptionKeys.jwtSecretKey
    },
    isOperationSign:{
      type: "boolean",
      defaultsTo: true
    },
    expiryInSeconds:{
      type: "number",
      defaultsTo: 86400,
      description: "Expiry time of token in seconds"
    }
  },


  exits: {
    success:{
    },
    invalidToken: {"description":"Provided token is invalid."},
    invalidPayload: {"description":"Supplied payload is invalid"}
  },


  fn: async function (inputs, exits) {
    var jwt = require('jsonwebtoken');
      var payload = JSON.parse(JSON.stringify(inputs.payload));
      payload['alg'] = inputs.algorithm;
      payload['iss'] = inputs.iss;
      payload['sub'] = inputs.sub;
      payload['aud'] = inputs.aud;
      payload['iat'] = Math.round((new Date()).getTime() / 1000);
      /*var token = await jwt.sign(JSON.parse(JSON.stringify(inputs.payload)), 
        inputs.secretKey, {algorithm: inputs.algorithm, expiresIn: inputs.expiryInSeconds});*/
      var token = await jwt.sign(payload, 
        inputs.secretKey, {algorithm: inputs.algorithm, expiresIn: inputs.expiryInSeconds});
      return exits.success(token);
  }
};

