const { gql } = require("apollo-server")
const _ = require("lodash");
//gql - allows to write schema in a more readable way

const typeDefs = gql`

type User{
    id: ID!
    name: String!
    username: String!
    age: Int!
    nationality: Nationality!
    friends:[User!]
    favouriteMovies: [Movie!]
}

type Movie {
    id: ID!
    name:String!
    yearOfPublication:Int!
    isInTheaters: Boolean!
}

input UserInput {
     name: String!
    username: String!
    age: Int!
    nationality: Nationality = Indian
}

input updateUserIput{
    id: ID!
    newUsername: String!
}
type Mutation {
    createUser(input: UserInput):User!
    updateUsername(input: updateUserIput): User
    deleteUser(id: ID!):User
}

enum Nationality {
    American
    Indian
    Japanese
}
    type Query {
        users : [User!]!,
        user(id:ID!):User!
        movies:[Movie!]!
        movie(name: String!):Movie!
    }
`

module.exports = {
    typeDefs    }