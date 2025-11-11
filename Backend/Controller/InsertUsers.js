const client=require('../DbConfig/mongoClient')

async function insertUser(formData) {
  await client.connect();
  const db = client.db("FullStack");
  const Admin = db.collection("Admin");
  await Admin.insertOne(formData);
}


module.exports=insertUser;