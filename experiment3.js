const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

const schema = buildSchema(`
  type Student { id: ID!, name: String!, age: Int! }
  type Query { students: [Student], student(id: ID!): Student }
  type Mutation { addStudent(name: String!, age: Int!): Student }
`);

const students = [
  { id: "1", name: "Aman", age: 21 },
  { id: "2", name: "Riya", age: 20 },
];

const root = {
  students: () => students,
  student: ({ id }) => students.find((student) => student.id === id),
  addStudent: ({ name, age }) => {
    const student = { id: String(students.length + 1), name, age };
    students.push(student);
    return student;
  },
};

const app = express();
app.use("/graphql", graphqlHTTP({ schema, rootValue: root, graphiql: true }));
const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`GraphQL: http://localhost:${port}/graphql`));