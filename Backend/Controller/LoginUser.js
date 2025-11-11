const client = require('../DbConfig/mongoClient')
async function LoginUser(res, data) {
    await client.connect();
    const db = client.db("FullStack");
    const users = db.collection("Admin");
    const allUsers = await users.findOne({email:data.email});
    if (allUsers.password===data.password) {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(allUsers));
    }
}
module.exports = LoginUser