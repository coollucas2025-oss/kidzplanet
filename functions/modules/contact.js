const functions = require("firebase-functions");
const nodemailer = require("nodemailer");

exports.sendEmail = functions
  .runWith({ enforceAppCheck: true })
  .https.onCall((data, context) => {
    if (context.app === undefined) {
      throw new functions.https.HttpsError(
        "failed-precondition",
        "The function must be called from an App Check verified app."
      );
    }

    let transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: { user: "tecfoxmailsender@gmail.com", pass: "horeczaghapvupqm" },
    });

    const mailOptions = {
      from: "noreply@tecfox.ch",
      to: "info@kidzplanet.ch",
      subject: "neue Nachricht von kidzplanet.ch",
      html: `<p style="font-size: 16px;">Name: ${data["firstName"]} ${data["lastName"]}</p>
      <p style="font-size: 16px;">E-Mail: ${data["email"]}</p>
      <p style="font-size: 16px;">Nachricht: ${data["message"]}</p>`,
    };

    return new Promise((resolve, reject) => {
      transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
          console.log("Nachricht nicht gesendet, error: ", error);
          reject(error);
        }
        resolve();
      });
    });
  });
