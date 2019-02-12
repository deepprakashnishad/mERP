var request = require('supertest');
var assert = require('assert');
var should = require('should');
var randomstring = require('randomstring');
describe("SubjectController", function () {
	var user;
	let token;
	let data = {"name": "fullName"+randomstring.generate(4),
					"shortName": randomstring.generate({length: 4, charset: 'alphabetic'})
			};

	before(function(){
		return new Promise(function(done){
			request(sails.hooks.http.app)
				.post("/UserLogin/login")
				.auth("0000000000", "admin")
				.send()
				.end(function(err, res){
					if(err) throw err;
					token = ***REMOVED***
					done();
				});
		});
	});
	describe('createSubject', function(){
		it('should not create subject and return permission denied', function(done){
			request(sails.hooks.http.app)
			.post('/Subject')
				.send(data)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should create subject and return subject with id', function(done){
			request(sails.hooks.http.app)
				.post('/Subject')
				.send(data)
				.set({Authorization: "Bearer "+token})
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(201);
				res.body.should.have.property("name", data.name);
				res.body.should.have.property("shortName", data.shortName);
				data.id = res.body.id;
				done();
			});
		});
	});

	describe('getSubjectByQuery', function(){
		it('should get subject with given shortName', function(done){
			request(sails.hooks.http.app)
			.get('/Subject')
			.query({"shortName": data.shortName})
			.end(function(err, res){
				if(err) throw err;

				res.status.should.eql(200);
				res.body[0].should.have.property("shortName", data.shortName);
				res.body[0].should.have.property("name", data.name);
				done();
			});
		});

		it('should get list of subjects', function(done){
			request(sails.hooks.http.app)
			.get('/Subject')
			.end(function(err, res){
				if(err) throw err;

				res.status.should.eql(200);
				res.body.length.should.not.eql(0);
				done()
			});
		});
	});


	describe('updateSubject', function(){
		it('should not update subject and return permission denied', function(done){
			request(sails.hooks.http.app)
			.put('/Subject')
				.send(data)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should update subject and return updated value', function(done){
			data.name = "fullName"+randomstring.generate(4);
			request(sails.hooks.http.app)
				.put("/Subject")
				.set('Authorization', 'Bearer '+token)
				.send(data)
				.end(function(err, res){
					if(err) throw err;
					res.status.should.eql(200);
					res.body[0].should.have.property("name", data.name);
					res.body[0].should.have.property("shortName", data.shortName);
					done();
				});
		});
	});

	describe('deleteSubject', function(){
		it('should not delete subject and return permission denied', function(done){
			request(sails.hooks.http.app)
			.put('/Subject/'+data.id)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should delete subject and return deleted record', function(done){
			request(sails.hooks.http.app)
			.delete('/Subject/'+data.id)
			.set('Authorization', 'Bearer '+token)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(200);
				res.body[0].should.have.property("shortName", data.shortName);
				done();
			});
		});
	});
});