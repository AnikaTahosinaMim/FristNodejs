const cors = require("cors");
const express = require("express");
const app = express();
const { MongoClient, ServerApiVersion } = require("mongodb");
const port = process.env.PORT || 5000;
app.use(cors());
const uri = `mongodb+srv://simpeCrub:MtPnI4mTZ3TpL5bL@cluster0.ilw1ocg.mongodb.net/?appName=Cluster0`;
// Ib:simpeCrub
// pass:MtPnI4mTZ3TpL5bL
// mongodb+srv://<db_username>:<db_password>@cluster0.ilw1ocg.mongodb.net/?appName=Cluster0
// mongodb+srv://simpeCrub:MtPnI4mTZ3TpL5bL@cluster0.ilw1ocg.mongodb.net/?appName=Cluster0
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});
const run = async () => {
  try {
    await client.connect();
    const db = client.db("simpleCrud");
    const userCollection = db.collection("users");
    app.get("/users",async(req,res)=>{
      const cursor = userCollection.find()
      const result = await cursor.toArray()
      res.send(result)
    })


    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!",
    );
  } finally {
  }
};
run().catch(console.dir);
app.use(express.json());
app.get("/", (req, res) => {
  res.send("simple curd server is runing");
});
app.listen(port, () => {
  console.log(`simple crub server is running ${port}`);
});
// try {
// } catch (error) {
//   console.error(error);
// }
// finally{

// }
