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
        },
        Mutation:{
            createUser: (parent,args) =>{
                const user = args.input;
                const lastId = UserList[UserList.length - 1].id;
                user.id = lastId + 1; // Assign a new ID based on the last user's ID
                UserList.push(user); // Add the new user to the UserList
                return user; // Return the newly created user
            },
            updateUsername:(parent,args) =>{
                const {id,newUsername} = args.input;
               let userUpdated ;
                UserList.forEach((user) => {
                    if (Number(user.id) === Number(id)) {
                        user.username = newUsername; // Update the username
userUpdated = user; // Store the updated user
                    }
                  
                });
            return userUpdated; // Return the updated user
                // Return the updated user  
                // return _.find(UserList, { id: Number(id) }); 
                
            },
            deleteUser : (parent,args) =>{
                const id = args.id;
                _.remove(UserList,(user)=>Number(user.id) === Number(id));
                return null;
            }

        }
}

module.exports = {
    resolvers
}