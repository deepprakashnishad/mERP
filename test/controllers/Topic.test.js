var request = require('supertest');
var assert = require('assert');
var should = require('should');
var randomstring = require('randomstring');
describe("TopicController", function () {
	var user;
	let token;
	let data = {"title": "fullName"+randomstring.generate(4),
					"description": randomstring.generate({length: 25, charset: 'alphabetic'})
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
	describe('createTopic', function(){
		it('should not create topic and return permission denied', function(done){
			request(sails.hooks.http.app)
			.post('/Topic')
				.send(data)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should create topic and return topic with id', function(done){
			request(sails.hooks.http.app)
				.post('/Topic')
				.send(data)
				.set({Authorization: "Bearer "+token})
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(201);
				res.body.should.have.property("title", data.title);
				res.body.should.have.property("description", data.description);
				data.id = res.body.id;
				done();
			});
		});
	});

	describe('getTopicByQuery', function(){
		it('should get topic with given shortName', function(done){
			request(sails.hooks.http.app)
			.get('/Topic')
			.query({"title": data.title})
			.end(function(err, res){
				if(err) throw err;

				res.status.should.eql(200);
				res.body[0].should.have.property("title", data.title);
				res.body[0].should.have.property("description", data.description);
				done();
			});
		});

		it('should get list of topics', function(done){
			request(sails.hooks.http.app)
			.get('/Topic')
			.end(function(err, res){
				if(err) throw err;

				res.status.should.eql(200);
				res.body.length.should.not.eql(0);
				done()
			});
		});
	});


	describe('updateTopic', function(){
		it('should not update topic and return permission denied', function(done){
			request(sails.hooks.http.app)
			.put('/Topic')
				.send(data)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should update topic and return updated value', function(done){
			data.title = "fullName"+randomstring.generate(4);
			request(sails.hooks.http.app)
				.put("/Topic")
				.set('Authorization', 'Bearer '+token)
				.send(data)
				.end(function(err, res){
					if(err) throw err;
					res.status.should.eql(200);
					res.body[0].should.have.property("title", data.title);
					res.body[0].should.have.property("description", data.description);
					done();
				});
		});
	});

	describe('deleteTopic', function(){
		it('should not delete topic and return permission denied', function(done){
			request(sails.hooks.http.app)
			.put('/Topic/'+data.id)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should delete topic and return deleted record', function(done){
			request(sails.hooks.http.app)
			.delete('/Topic/'+data.id)
			.set('Authorization', 'Bearer '+token)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(200);
				res.body[0].should.have.property("title", data.title);
				done();
			});
		});
	});
});