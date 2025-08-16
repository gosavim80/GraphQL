const { UserList , MovieList } = require("./FakeData")
const _ = require("lodash")

const resolvers = {
    Query: {
        users: () => {
            return UserList;
        },
        user:(parent,args) =>{
            const id = args.id
            console.log(id)
            //const id= args.id this is samwe as above
            //find method will return the first element that matches the condition
            // const user =  _.find(UserList , {id : Number(id)});
            const user = _.find(UserList, (user) => Number(user.id) === Number(id));

            return user
        },
        movie:(parent, args) => {
            const name = args.name;
            //find method will return the first element that matches the condition
            const movie = _.find(MovieList, { name: name });
            return movie;
        },
      
    },
      User: {
           favouriteMovies: () =>{
                return _.filter(MovieList , (movie)=>movie.yearOfPublication > 2005 && movie.yearOfPublication<=2010);
           }
        }
}

module.exports = {
    resolvers
}