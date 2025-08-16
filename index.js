const {ApolloServer} = require('apollo-server');
const {typeDefs} = require('./schema/type-defs');
const {resolvers} = require('./schema/resolvers');


//resolvers are function to play with data
const server  = new ApolloServer({typeDefs , resolvers})

server.listen().then(({url})=>{
    console.log('Server is running on http://localhost:4000',url);
})