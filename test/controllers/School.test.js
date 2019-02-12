var request = require('supertest');
var assert = require('assert');
var should = require('should');
var randomstring = require('randomstring');
describe("SchoolController", function () {
	var user;
	let token;
	let data = {"name": randomstring.generate(8)+" school"};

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
	describe('createSchool', function(){
		it('should not create school and return permission denied', function(done){
			request(sails.hooks.http.app)
			.post('/School')
				.send(data)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should create school and return school with id', function(done){
			request(sails.hooks.http.app)
				.post('/School')
				.send(data)
				.set({Authorization: "Bearer "+token})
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

	describe('getSchoolByQuery', function(){
		it('should get school with given name', function(done){
			request(sails.hooks.http.app)
			.get('/School')
			.query({"name": data.name})
			.end(function(err, res){
				if(err) throw err;

				res.status.should.eql(200);
				res.body[0].should.have.property("name", data.name);
				done();
			});
		});

		it('should get list of schools', function(done){
			request(sails.hooks.http.app)
			.get('/School')
			.end(function(err, res){
				if(err) throw err;

				res.status.should.eql(200);
				res.body.length.should.not.eql(0);
				done()
			});
		});
	});


	describe('updateSchool', function(){
		it('should not update school and return permission denied', function(done){
			request(sails.hooks.http.app)
			.put('/School')
				.send(data)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should update school and return updated value', function(done){
			data.name = randomstring.generate(6)+" school";
			request(sails.hooks.http.app)
				.put("/School")
				.set('Authorization', 'Bearer '+token)
				.send(data)
				.end(function(err, res){
					if(err) throw err;
					res.status.should.eql(200);
					res.body[0].should.have.property("name", data.name);
					done();
				});
		});
	});

	describe('deleteSchool', function(){
		it('should not delete school and return permission denied', function(done){
			request(sails.hooks.http.app)
			.put('/School/'+data.id)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should delete school and return deleted record', function(done){
			request(sails.hooks.http.app)
			.delete('/School/'+data.id)
			.set('Authorization', 'Bearer '+token)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(200);
				res.body[0].should.have.property("name", data.name);
				done();
			});
		});
	});
});