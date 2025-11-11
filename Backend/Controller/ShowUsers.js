const client=require('../DbConfig/mongoClient')
async function showUsers(res) {
  await client.connect();
  const db = client.db("FullStack");
  const users = db.collection("Admin");
  const allUsers = await users.find().toArray();

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(allUsers));
}


module.exports=showUsers