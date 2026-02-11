const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(bodyParser.urlencoded({ extended: true })); // Use true instead of false
app.use(express.json()); // To parse JSON data

app.use(cors());

app.use(express.static(__dirname));

require('dotenv').config();
console.log(process.env.EMAIL_USER)


const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});


app.post('/submit-form', (req, res) => {
  const name = req.body.name;
  const email = req.body.email;
  const phone = req.body.phone;
  const query = req.body.query;

  const mailOptions = {
    from: email, 
    to: "kunalkhachane627@gmail.com", 
    subject: 'Form Submitted Successfully',
    text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nQuery: ${query}`
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log(error);
      //res.status(500).send('Error sending email');
      res.status(500).send(`<script>alert('Try again!!') window.location.href = 'contact.html'</script>`);
    } else {
      console.log('Email sent: ' + info.response);
      //res.status(200).send('Email sent successfully');

      const confirmationMailOptions = {
        from: "kunalkhachane627@gmail.com",
        to: email,
        subject: "Query Received - Thank You!",
        text: `Dear ${name},\n\nWe have received your query. Our team will contact you within 1-2 business days.\n\nThank you for reaching out to us!\n\nBest Regards,\nPinnacle Technologies`
      };

      transporter.sendMail(confirmationMailOptions, (err, info) => {
        if (err) {
          console.log("Confirmation email error: ", err);
        } else {
          console.log("Confirmation email sent: ", info.response);
        }
      });


      res.status(200).send(`<script>alert('Form submitted successfully!'); window.location.href = 'index.html'</script>`);
    }
    
  });
    //res.redirect('/contact.html');
});


// const hostname = '127.0.0.1';
const port = 3000;

app.listen(port, () => {
    // console.log(`Server running at http://${hostname}:${port}/`);
    console.log("server is running on port : ",port)
  });
