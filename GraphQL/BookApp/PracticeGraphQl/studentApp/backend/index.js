import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import cors from "cors";
import { students } from "../Students.js";

const typeDefs = `#graphql
    type Student {
        id: ID
        name: String
        rollNumber: Int
        age: Int
        address: Int
    }

    type Query {
        allStudents: [Student]
        indivitualStudent(id:ID):Student
        fetchWithName(name:String):[Student]
    }

    type Mutation{
    addStudent(id:ID,name:String,rollNumber:Int,age:Int,address:Int):Student
    updateStudentWithId(id:ID!,name:String):Student
    deleteUserWithId(id:ID!):Student
    
    }
`;

const resolvers = {
  Query: {
    allStudents: () => students,
    indivitualStudent: (_, args) => {
      return students.find((student) => student.id == args.id);
    },
    fetchWithName:(_,args)=>{
        return students.filter((student)=>student.name===args.name)
    }
  },

  Mutation:{
    addStudent:(_,{name,rollNumber,age,address})=>{
        const newStudent={id:Number(students.length+1),name,rollNumber,age,address}
        students.push(newStudent)
        return newStudent
    },
    deleteUserWithId: (_, { id }) => {
    const index = students.findIndex(student => student.id === id);
    if (index !== -1) {
        return students.splice(index, 1)[0]; // returns deleted student
    }
    return null; // or handle not found case
}
,
    updateStudentWithId:(_,{id,name})=>{
        let stu=students.find((student)=>student.id==id);
        
        if(stu){
            stu.name=name
             return stu
        }
        return "OK"
       
    }
  }
};

const app = express();

async function startApolloServer() {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start(); // Required before using middleware

  app.use(cors({}));
  app.use(express.json());

  app.use("/graphql", expressMiddleware(server));

  app.listen(3000, () => {
    console.log(
      "🚀 Apollo GraphQL server running at http://localhost:3000/graphql"
    );
  });
}

startApolloServer();
