var request = require('supertest');
var assert = require('assert');
var should = require('should');
var randomstring = require('randomstring');
describe("PersonController", function () {
	var user;
	let adminToken, normalToken;

	let normalUser = {
		"name": "mName"+randomstring.generate(4)+" "+randomstring.generate(4),
						"mobile": randomstring.generate({length: 10, charset: 'numeric'}),
						"email": randomstring.generate(10)+"@gmail.com",
						"password":"pass"};
	let data = {"name": randomstring.generate(6)+ " " + randomstring.generate(5),
				"mobile": randomstring.generate({length: 10, charset: 'numeric'}),
				"email": randomstring.generate(10)+"@gmail.com"
			};

	let resourceLength = 1;

	before(function(){
		return new Promise(function(done){
			request(sails.hooks.http.app)
				.post("/UserLogin/login")
				.auth("0000000000", "admin")
				.send()
				.end(function(err, res){
					if(err) throw err;
					adminToken = ***REMOVED***
					done();
				});
		});
	});
	before(function(){
		return new Promise(function(done){
			request(sails.hooks.http.app)
				.post('/UserLogin')
				.send(normalUser)
				.end(function(err, res){
					if(err) throw err;		
					normalToken = ***REMOVED***
					normalUser.id = res.body.id;
					done();
				});
		});
	});


	describe('createPerson', function(){
		it('should not create person and return permission denied without token', function(done){
			request(sails.hooks.http.app)
			.post('/Person')
				.send(data)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should not create person and return permission denied with insufficient permission', function(done){
			request(sails.hooks.http.app)
			.post('/Person')
				.send(data)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});		

		it('should create person and return person with id', function(done){
			request(sails.hooks.http.app)
				.post('/Person')
				.send(data)
				.set({Authorization: "Bearer "+adminToken})
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(201);
				res.body.should.have.property("name", data.name);
				res.body.should.have.property("id");
				data.id = res.body.id;
				done();
			});
		});
	});

	describe('getPersonByQuery', function(){
		it('should not get person details and return status 403 without token', function(done){
			request(sails.hooks.http.app)
			.get('/Person')
			.end(function(err, res){
				if(err) throw err;

				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should get once own details with valid token', function(done){
			request(sails.hooks.http.app)
			.get('/Person')
			.set('Authorization', 'Bearer '+normalToken)
			.end(function(err, res){
				if(err) throw err;

				res.status.should.eql(200);
				res.body.should.have.property('id', normalUser.id);
				done();
			});
		});

		it('should return person list for authorize user', function(done){
			request(sails.hooks.http.app)
			.get('/Person')
			.set('Authorization', 'Bearer '+ adminToken)
			.end(function(err, res){
				if(err) throw err;

				res.status.should.eql(200);
				res.body.length.should.be.aboveOrEqual(2);
				done();
			});
		});

		it('should return person with requested query for authorize user', function(done){
			console.log(normalUser.name);
			request(sails.hooks.http.app)
			.get('/Person')
			.set('Authorization', 'Bearer '+ adminToken)
			.query({'name': normalUser.name})
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(200);
				res.body.length.should.be.aboveOrEqual(1);
				done();
			});
		});
	});


	describe('updatePerson', function(){
		it('should not update person and return permission denied', function(done){
			request(sails.hooks.http.app)
			.put('/Person')
				.send(data)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should update own record and return updated value', function(done){
			normalUser.name = randomstring.generate(8);
			request(sails.hooks.http.app)
				.put("/Person")
				.set('Authorization', 'Bearer '+ normalToken)
				.send(normalUser)
				.end(function(err, res){
					if(err) throw err;
					res.status.should.eql(200);
					res.body[0].should.have.property("name", normalUser.name);
					done();
				});
		});

		it('should not update other person record without authorization', function(done){
			data.name = randomstring.generate(8);
			request(sails.hooks.http.app)
				.put("/Person")
				.set('Authorization', 'Bearer '+ normalToken)
				.send(data)
				.end(function(err, res){
					if(err) throw err;
					res.status.should.eql(403);
					res.body.should.have.property("msg", "Permission denied");
					done();
				});
		});

		it('should update other person record and return updated value with Authorization', function(done){
			data.name = randomstring.generate(8);
			request(sails.hooks.http.app)
				.put("/Person")
				.set('Authorization', 'Bearer '+ adminToken)
				.send(data)
				.end(function(err, res){
					if(err) throw err;
					res.status.should.eql(200);
					res.body[0].should.have.property("name", data.name);
					done();
				});
		});		
	});

	describe('assignResourceToPerson', function(){
		it('should not assign resource with insufficient permission', function(done){
			request(sails.hooks.http.app)
			.put('/Person/assignResource')
			.set('Authorization', 'Bearer '+normalToken)
			.send({"personid":data.id, "resources":[3,4,5]})
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should assign resource with proper Authorization', function(done){
			request(sails.hooks.http.app)
			.put('/Person/assignResource')
			.set('Authorization', 'Bearer '+adminToken)
			.send({"personid":data.id, "resources":[3,4,5]})
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(200);
				res.body.should.have.property("resources");
				res.body.resources.length.should.be.aboveOrEqual(3);
				resourceLength = res.body.resources.length;
				done();
			});
		});
	});

	describe('removeResourceFromPerson', function(){
		it('should not remove resource from person with insufficient permission', function(done){
			request(sails.hooks.http.app)
			.put('/Person/removeResource')
			.set('Authorization', 'Bearer '+normalToken)
			.send({"personid":data.id, "resources":[3,4,5]})
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should remove resource with proper Authorization', function(done){
			request(sails.hooks.http.app)
			.put('/Person/removeResource')
			.set('Authorization', 'Bearer '+adminToken)
			.send({"personid":data.id, "resources":[3,4,5]})
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(200);
				res.body.should.have.property("resources");
				res.body.resources.length.should.be.eql(resourceLength-3);
				done();
			});
		});
	});

	describe('deletePerson', function(){
		it('should not delete person and return permission denied without Authorization token', function(done){
			request(sails.hooks.http.app)
			.delete('/Person/'+data.id)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should not delete other person and return permission denied with insufficient permission', function(done){
			request(sails.hooks.http.app)
			.delete('/Person/'+data.id)
			.set('Authorization', 'Bearer ' + normalToken)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should delete oneself with valid token', function(done){
			request(sails.hooks.http.app)
			.delete('/Person/'+normalUser.id)
			.set('Authorization', 'Bearer ' + normalToken)
			.end(function(err, res){
				if(err) throw err;

				res.status.should.eql(200);
				res.body[0].should.have.property("name", normalUser.name);
				done();
			});
		})

		it('should delete other person and return deleted record with proper Authorization', function(done){
			request(sails.hooks.http.app)
			.delete('/Person/'+data.id)
			.set('Authorization', 'Bearer '+ adminToken)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(200);
				res.body[0].should.have.property("name", data.name);
				done();
			});
		});
	});
});