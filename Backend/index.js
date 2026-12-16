// import all packages

// loads .env file contents in to process.env by default
require('dotenv').config()
require('./config/db')
const express = require('express')
const cors = require('cors')
const routes = require('./routes/allRoutes')

// create server using express package
const server = express()

// enable cors in server
server.use(cors())

// setup a port number to run server in the internet
const PORT = process.env.PORT

server.use(express.json());   // lets the server read JSON body
server.use(routes);           // mounts your /register route

// start server to listen client request to that port / available server in internet
server.listen(PORT,()=>{
    console.log("Server started");
})

// resolve API using express
server.get('/',(req,res)=>{
    res.status(200).send(`<h1>Server started and waiting for the client request</h1>`)
})

