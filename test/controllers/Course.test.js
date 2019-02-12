var request = require('supertest');
var assert = require('assert');
var should = require('should');
var randomstring = require('randomstring');
describe("CourseController", function () {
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
	describe('createCourse', function(){
		it('should not create course and return permission denied', function(done){
			request(sails.hooks.http.app)
			.post('/Course')
				.send(data)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should create course and return course with id', function(done){
			request(sails.hooks.http.app)
				.post('/Course')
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

	describe('getCourseByQuery', function(){
		it('should get course with given shortName', function(done){
			request(sails.hooks.http.app)
			.get('/Course')
			.query({"shortName": data.shortName})
			.end(function(err, res){
				if(err) throw err;

				res.status.should.eql(200);
				res.body[0].should.have.property("shortName", data.shortName);
				res.body[0].should.have.property("name", data.name);
				done();
			});
		});

		it('should get list of courses', function(done){
			request(sails.hooks.http.app)
			.get('/Course')
			.end(function(err, res){
				if(err) throw err;

				res.status.should.eql(200);
				res.body.length.should.not.eql(0);
				done()
			});
		});
	});


	describe('updateCourse', function(){
		it('should not update course and return permission denied', function(done){
			request(sails.hooks.http.app)
			.put('/Course')
				.send(data)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should update course and return updated value', function(done){
			data.name = "fullName"+randomstring.generate(4);
			request(sails.hooks.http.app)
				.put("/Course")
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

	describe('deleteCourse', function(){
		it('should not delete course and return permission denied', function(done){
			request(sails.hooks.http.app)
			.put('/Course/'+data.id)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should delete course and return deleted record', function(done){
			request(sails.hooks.http.app)
			.delete('/Course/'+data.id)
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