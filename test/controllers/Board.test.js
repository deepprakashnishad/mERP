var request = require('supertest');
var assert = require('assert');
var should = require('should');
var randomstring = require('randomstring');
describe("BoardController", function () {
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
	describe('createBoard', function(){
		it('should not create board and return permission denied', function(done){
			request(sails.hooks.http.app)
			.post('/Board')
				.send(data)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should create board and return board with id', function(done){
			request(sails.hooks.http.app)
				.post('/Board')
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

	describe('getBoardByQuery', function(){
		it('should get board with given shortName', function(done){
			request(sails.hooks.http.app)
			.get('/Board')
			.query({"shortName": data.shortName})
			.end(function(err, res){
				if(err) throw err;

				res.status.should.eql(200);
				res.body[0].should.have.property("shortName", data.shortName);
				res.body[0].should.have.property("name", data.name);
				done();
			});
		});

		it('should get list of boards', function(done){
			request(sails.hooks.http.app)
			.get('/Board')
			.end(function(err, res){
				if(err) throw err;

				res.status.should.eql(200);
				res.body.length.should.not.eql(0);
				done()
			});
		});
	});


	describe('updateBoard', function(){
		it('should not update board and return permission denied', function(done){
			request(sails.hooks.http.app)
			.put('/Board')
				.send(data)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should update board and return updated value', function(done){
			data.name = "fullName"+randomstring.generate(4);
			request(sails.hooks.http.app)
				.put("/Board")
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

	describe('deleteBoard', function(){
		it('should not delete board and return permission denied', function(done){
			request(sails.hooks.http.app)
			.put('/Board/'+data.id)
			.end(function(err, res){
				if(err) throw err;
				res.status.should.eql(403);
				res.body.should.have.property("msg", "Permission denied");
				done();
			});
		});

		it('should delete board and return deleted record', function(done){
			request(sails.hooks.http.app)
			.delete('/Board/'+data.id)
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