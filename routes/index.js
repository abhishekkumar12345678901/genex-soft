var express = require('express');
var router = express.Router();
var nodemailer = require('nodemailer');


// nodemailer setup
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
      user: 'clients@genexsoft.com',
      pass: 'icam lhtl flxm qbut'
  }
});

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index');
});

/* GET about page. */
router.get('/about', function(req, res, next) {
  res.render('about');
});

/* GET contact page. */
router.get('/contact', function(req, res, next) {
  res.render('contact');
});

/* GET packeges page. */
router.get('/package', function(req, res, next) {
  res.render('package');
});
/* GET packege-list page. */
router.get('/package-list', function(req, res, next) {
  res.render('package-list');
});


// Degital marketing all pages
/* GET Pages for Digital Marketing SEO  page. */
router.get('/seo', function(req, res, next) {
  res.render('seo');
});

/* GET Pages for reputation-management  page. */
router.get('/reputation-management', function(req, res, next) {
  res.render('reputation-management');
});

/* GET Pages for local-citation  page. */
router.get('/local-citation', function(req, res, next) {
  res.render('local-citation');
});

/* GET Pages for conversion-rate-optimization  page. */
router.get('/conversion-rate-optimization', function(req, res, next) {
  res.render('conversion-rate-optimization');
});

/* GET Pages for paid-advertising  page. */
router.get('/paid-advertising', function(req, res, next) {
  res.render('paid-advertising');
});


/* GET Pages for seo-deliverables  page. */
router.get('/seo-deliverables', function(req, res, next) {
  res.render('seo-deliverables');
});

// web and mobile developement
/* GET Pages for Responsive Web Design  page. */
router.get('/responsive-web-design', function(req, res, next) {
  res.render('responsive-web-design');
});

/* GET Pages for web-development  page. */
router.get('/web-development', function(req, res, next) {
  res.render('web-development');
});

/* GET Pages for web-development  page. */
router.get('/app-development', function(req, res, next) {
  res.render('app-development');
});

// web and STRATEGY & CONSULTING
/* GET Pages for Email Marketing  page. */
router.get('/email-marketing', function(req, res, next) {
  res.render('email-marketing');
});

/* GET Pages for content development  page. */
router.get('/content-development', function(req, res, next) {
  res.render('content-development');
});

// form Submissin code
router.post('/submit-form', (req, res) => {
    const { name, email, message, number } = req.body;

    const mailOptions = {
        from: 'clients@genexsoft.com',
        to: email,
        subject: 'Subject of the Email',
        text: `Hello ${name},\n\n${message} \n\n${number}`
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            return res.status(500).send(error.toString());
        }
        // res.status(200).send('Email sent: ' + info.response);
        res.status(200).send(`Form submited sucessfully ${name}`)
    });
});

// form Submissin of home page form code
router.post('/submit-home-form', (req, res) => {
  const { name, email, subject, number } = req.body;

  const mailOptions = {
      from: 'clients@genexsoft.com',
      to: email,
      subject: 'Subject of the Email',
      text: `Hello ${name},\n\n${subject} \n\n${number}`
  };

  transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
          return res.status(500).send(error.toString());
      }
      // res.status(200).send('Email sent: ' + info.response);
      res.status(200).send(`Form submited sucessfully ${name}`)
  });
});

module.exports = router;
