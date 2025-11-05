const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp(functions.config().firebase);

exports.addData = functions.https.onRequest((req, res) => {
  const collection = req.body.collection;
  const id = req.body.id;
  const data = req.body.data;
  const pw = req.body.pw;

  console.log("got a request:", req.body);

  if (pw === "kidzplanet2020") {
    admin
      .firestore()
      .doc(collection + "/" + id)
      .set(data)
      .then(() => res.send("success"))
      .catch((e) => {
        res.send(e);
      });
  } else {
    res.send("no access");
  }
});
