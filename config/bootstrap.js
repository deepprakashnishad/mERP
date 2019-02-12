/**
 * Bootstrap
 * (sails.config.bootstrap)
 *
 * An asynchronous bootstrap function that runs just before your Sails app gets lifted.
 * > Need more flexibility?  You can also do this by creating a hook.
 *
 * For more information on bootstrapping your app, check out:
 * https://sailsjs.com/config/bootstrap
 */

var nodepath = require('path'), seedInfo;

function hasSeedInfo() {
    var seedPath = nodepath.resolve(sails.config.paths.config, 'env', sails.config.environment, 'seed');
    try {
        seedInfo = require(seedPath)
    } catch (e) {}
    return !_.isUndefined(seedInfo) && !_.isNull(seedInfo);
}

function doSeed(callback) {
    var self = this;
    _.each(seedInfo, function(value, key) {
        var model = self[key];
        if (!_.isNull(model) && !_.isUndefined(model)) {
            model.count().exec(function(err, count) {
                if (!err && count === 0 && !_.isEmpty(value)) {
                    sails.log.debug('Seeding ' + key + '...');
                    model.createEach(value).exec(function(err, results) {
                        if (err) {
                            sails.log.debug(err);
                        } else {
                            sails.log.debug((key + ' seed planted').grey);
                        }
                    });
                } else {
                    sails.log.debug((key + ' had models, so no seed needed').grey);
                }
            });
        }
    });
    callback();
}

async function createFirstUserLogin(){
  if(await UserLogin.count()==0){
    var person = await Person.findOne({"mobile": "0000000000"});
    if(person){
      let user = await UserLogin.create({"userid": person.mobile, "password":"admin", "person": person.id}).fetch();
      sails.log.debug("User seed successfully planted. Following are details: ");
      sails.log.debug("Userid: "+person.mobile);
      sails.log.debug("Person: "+person.id);
    }else{
      sails.log.debug("Admin person does not exist hence skipping user login creation");
    }
  }else{
    sails.log.debug(("Admin user login exists hence skipping user login creation").grey);
  }
}

async function assignResourceToRoles() {
  var roles = await Role.find().populate("resources");
  for (var i = 0; i < roles.length; i++) {
    var role = roles[i];
    if(role.resources.length==0){
      var resources = [];
      sails.log.debug('Assigning resources to role ' + role.name);
      if(role.name=="ADMIN"){
        resources = await Resource.find();
      }else if(role.name=="TEACHER"){
        resources = await Resource.find({
          resource: {in:["CREATE_TOPIC", "UPDATE_TOPIC", "DELETE_TOPIC", "GET_TOPIC"]}
        });
      }else if(role.name=="GUEST"){
        resources = await Resource.find({
          resource: {in:["GET_TOPIC"]}
        });
      }
      await Role.addToCollection(role.id, "resources").members(getResourceIds(resources));
    }else{
      sails.log.debug((role.name + "role has resources so skipping resource assignment").grey);
    }
  }
}

async function assignResourceToFirstAdmin(){
  var person = await Person.findOne({"mobile":"0000000000"}).populate("resources");
  if(person){
    const adminRole = await Role.findOne({name: "ADMIN"}).populate("resources");
    if(person.role==null){
      sails.log.debug('Assigning role to first admin user');
      await Person.update({id:person.id}, {role: adminRole.id});
      sails.log.debug('Role assigned successfully');
    }else{
      sails.log.debug(("Role already assigned").grey);
    }
    if(person.resources.length==0){
      sails.log.debug('Assigning resource to first admin user');
      await Person.addToCollection(person.id, "resources").members(getResourceIds(adminRole.resources));
      sails.log.debug('Resource assigned successfully to first user');
    }else{
      sails.log.debug(("Resources already assigned to first user").grey);
    }
  }else{
    sails.log.debug("No user found");
  }
}

function getResourceIds(resources) {
  
  var resourceIds = [];
  for (var i = 0; i < resources.length; i++) {
    resourceIds[i] = resources[i].id;
  }
  return resourceIds;
}

module.exports.bootstrap = async function(done) {

  // By convention, this is a good place to set up fake data during development.
  //
  // For example:
  // ```
  // // Set up fake development data (or if we already have some, avast)
  // if (await User.count() > 0) {
  //   return done();
  // }
  //
  // await User.createEach([
  //   { emailAddress: 'ry@example.com', fullName: 'Ryan Dahl', },
  //   { emailAddress: 'rachael@example.com', fullName: 'Rachael Shaw', },
  //   // etc.
  // ]);
  // ```

  // Don't forget to trigger `done()` when this bootstrap function's logic is finished.
  // (otherwise your server will never lift, since it's waiting on the bootstrap)
  if (sails.config.seed && hasSeedInfo()) {
    async.series([doSeed], done);
    createFirstUserLogin();
    assignResourceToRoles();
    assignResourceToFirstAdmin();
  }else{
    return done();
  }

};
