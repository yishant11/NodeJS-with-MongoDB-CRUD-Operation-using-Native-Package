// import express from "express";
// const app = express();
// const port = 4567;
// import usersList from "./controller/usercontroller.js";

// app.use(express.urlencoded({ extended: true }));

// app.set("view engine", "ejs");

// app.get("/user", usersList);

// app.listen(port, () => {
//   console.log(`Server is running on port http://localhost:${port}`);
// });

// Dynamic Routes
// import express from "express";
// const app = express();
// const port = 4567;

// app.get("", (req, res) => {
//   let users = ["Ishant", "Rahul", "Vikas"];
//   let data = "";
//   for (let i = 0; i < users.length; i++) {
//     data += `<h1>${users[i]}</h1>`;
//   }
//   res.send(data);
// });

// app.get("/user/:id", (req, res) => {
//   res.send(`User name is ${req.params.id}`);
// });

// app.listen(port, () => {
//   console.log(`Server is running on port http://localhost:${port}`);
// });

// json api file implementation + dynamic routing on basis of fliter data with id and name.

// import express from "express";
// const app = express();
// const port = 4567;
// import userData from "./users.json" with { type: "json" };

// app.get("/", (req, res) => {
//   console.log(userData);
//   res.json(userData);
// });

// app.get("/user/:id",(req,res)=>{
//   const id = req.params.id;//id:1
//   console.log(id);
//   let filterdata = userData.filter((userData)=>{
//     return userData.id == id;
//   })
//   res.send(filterdata);
// })

// app.get("/username/:name",(req,res)=>{
//   const name = req.params.name;//name:Ishant
//   console.log(name);
//   let filterdata = userData.filter((userData)=>{
//     return userData.name.toLowerCase() == name.toLowerCase();
//   })
//   res.send(filterdata);
// })

// app.listen(port, () => {
//   console.log(`Server is running on port http://localhost:${port}`);
// });

// connection of mongodb of native package phase-1  with node

import express from "express";
import { MongoClient, ObjectId } from "mongodb";

const app = express();

const dbName = "school";
const url =
  "mongodb+srv://ishantyadav914078_db_user:ishantyadav@cluster0.n5xwok6.mongodb.net/";
const client = new MongoClient(url);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set("view engine", "ejs");

client.connect().then(() => {
  const db = client.db(dbName);

  // ye api h
  app.get("/students", async (req, res) => {
    const collection = db.collection("students");
    const students = await collection.find().toArray();
    console.log(students);
    res.send(students);
  });
  // ye api ui ki h
  app.get("/ui", async (req, res) => {
    const collection = db.collection("students");
    const students = await collection.find().toArray();
    console.log(students);
    res.render("students", { students });
  });

  app.get("/api/add", async (req, res) => {
    res.render("add-student");
  });
  app.post("/api/submit", async (req, res) => {
    const { name, age, city } = req.body;
    console.log(name, age, city);
    const collection = db.collection("students");
    await collection.insertOne({ name, age, city });
    console.log(req.body);
    res.send("Data added successfully");
  });
  app.post("/add-student-api", async (req, res) => {
    // to use this req.body, we need to use express.json() middleware
    // app.use(express.json());
    console.log(req.body);
    const { name, age, city } = req.body;
    if (!name || !age || !city) {
      return res
        .status(400)
        .send({ message: "Please fill all the fields", success: false });
    }
    const collection = db.collection("students");
    const result = await collection.insertOne(req.body);
    res
      .status(201)
      .send({ message: "Data added successfully", success: true, result });
  });

  app.delete("/delete/:id", async (req, res) => {
    console.log(req.params.id);
    const collection = db.collection("students");
    try {
      const result = await collection.deleteOne({
        _id: new ObjectId(req.params.id),
      });
      console.log(result);

      if (result.deletedCount === 0) {
        return res
          .status(404)
          .send({ message: "Student not found", success: false });
      }

      res.status(200).send({
        message: "Student data by ID deleted successfully",
        success: true,
      });
    } catch (error) {
      console.error(error);
      res
        .status(500)
        .send({ message: "Error deleting student", success: false });
    }
  });
  // we are deleting student data by id on ui using get request
  app.get("/ui/delete/:id", async (req, res) => {
    console.log(req.params.id);
    const collection = db.collection("students");
    const result = await collection.deleteOne({
      _id: new ObjectId(req.params.id),
    });
    console.log(result);

    if (result) {
      res.send(`Student data by ID deleted successfully`);
    } else {
      res.send(`Student not found`);
    }
  });
  // update in form
  app.get("/ui/student/:id", async (req, res) => {
    const id = req.params.id;
    console.log(id);
    const collection = db.collection("students");
    const result = await collection.findOne({
      _id: new ObjectId(req.params.id),
    });
    console.log(result)
    res.render("update-student", { student: result });
  });
});

app.set("view engine", "ejs");

// is wale function database k data ui pe ayega dynamically with studenst.ejs file ki help se in form of table

// app.get("/", async (req, res) => {
//   await client.connect();
//   console.log("MongoDB connected");
//   const db = client.db(dbName);
//   const collection = db.collection("students");
//   console.log(collection);

//   const students = await collection.find().toArray();
//   console.log(students);
//   res.render("students", { students });
//   console.log(students);
// });

// making api from mongodb

// app.get("/students", (req, res) => {
//   res.render("students", "students");
// });

// app.get("/form", (req, res) => {
//   res.render("form", { title: "Form Page" });
// });

// app.post("/submit", (req, res) => {
//   console.log(req.body);
//   res.send("Form submitted");
// });

app.listen(4590, () => {
  console.log("Server is running on port http://localhost:4590");
});
