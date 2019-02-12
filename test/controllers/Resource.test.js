var request = require('supertest');
var assert = require('assert');
var should = require('should');
var randomstring = require('randomstring');
describe("ResourceController", function () {
	var user;
	let token;
	let data = {"resource": randomstring.generate(8).toUpperCase()};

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
	describe('createResource', function(){
		it('should not create resource and return permission denied', function(done){
			request(sails.hooks.http.app)
			.post('/Resource')
				.send(data)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should create resource and return resource with id', function(done){
			request(sails.hooks.http.app)
				.post('/Resource')
				.send(data)
				.set({Authorization: "Bearer "+token})
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(201);
				res.body.should.have.property("resource", data.resource);
				res.body.should.have.property("id");
				data.id = res.body.id;
				done();
			});
		});
	});

	describe('getResourceByQuery', function(){
		it('should get resource with given resource', function(done){
			request(sails.hooks.http.app)
			.get('/Resource')
			.query({"resource": data.resource})
			.end(function(err, res){
				if(err) throw err;

				res.status.should.eql(200);
				res.body[0].should.have.property("resource", data.resource);
				done();
			});
		});

		it('should get list of resources', function(done){
			request(sails.hooks.http.app)
			.get('/Resource')
			.end(function(err, res){
				if(err) throw err;

				res.status.should.eql(200);
				res.body.length.should.not.eql(0);
				done()
			});
		});
	});


	describe('updateResource', function(){
		it('should not update resource and return permission denied', function(done){
			request(sails.hooks.http.app)
			.put('/Resource')
				.send(data)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should update resource and return updated value', function(done){
			data.resource = randomstring.generate(6).toUpperCase();
			request(sails.hooks.http.app)
				.put("/Resource")
				.set('Authorization', 'Bearer '+token)
				.send(data)
				.end(function(err, res){
					if(err) throw err;
					res.status.should.eql(200);
					res.body[0].should.have.property("resource", data.resource);
					done();
				});
		});
	});

	describe('deleteResource', function(){
		it('should not delete resource and return permission denied', function(done){
			request(sails.hooks.http.app)
			.put('/Resource/'+data.id)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should delete resource and return deleted record', function(done){
			request(sails.hooks.http.app)
			.delete('/Resource/'+data.id)
			.set('Authorization', 'Bearer '+token)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(200);
				res.body[0].should.have.property("resource", data.resource);
				done();
			});
		});
	});
});