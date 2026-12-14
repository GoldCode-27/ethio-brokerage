// const nodemailer = require('nodemailer');
// const transporter = nodemailer.createTransport({
//     host: process.env.SMTP_HOST,
//     port: process.env.SMTP_PORT || 587, // Use 587 as a common default fallback
//     secure: process.env.SMTP_SECURE === 'true', // Dynamically sets the secure flag (true for 465)
//     auth: {
//         user: process.env.SMTP_EMAIL_USER,
//         pass: process.env.SMTP_EMAIL_PASS,
//     },
// });
// transporter.verify(function(error, success) {
//     if (error) {
        
//         console.error('*** EMAIL SERVICE ERROR: Cannot connect to SMTP server. ***');
//         console.error('Check your SMTP configuration variables:', error.message);
//     } else {
//         console.log(' Email transporter is configured and ready to send mail.');
//     }
// });
// const sendEmail = async (options) => {
//     try {
//         const mailOptions = {
           
//             from: `ETHIO-BROKER-M4S <${process.env.SMTP_EMAIL_USER}>`, 
//             to: options.email,
//             subject: options.subject,
//             html: options.message,
//         };
    
        
//         let info = await transporter.sendMail(mailOptions);
        
//         console.log(`Email Sent! Message ID: ${info.messageId}`);
//         return info; 

//     } catch (err) {
//         console.error('Failed to send email:', err);
//         // Throw an error so the calling controller can handle the failure (e.g., return 500)
//         throw new Error(`Email sending failed for ${options.email}.`);
//     }
// };

// module.exports = sendEmail;
const nodemailer = require('nodemailer');

// Create the transporter object using the provided SMTP configuration
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT || 587, 
    secure: process.env.SMTP_SECURE === 'true', // True for 465, false for other ports like 587
    auth: {
        user: process.env.SMTP_EMAIL_USER,
        pass: process.env.SMTP_EMAIL_PASS,
    },
});

// Verify the connection configuration
transporter.verify(function(error, success) {
    if (error) {
        console.error('*** EMAIL SERVICE ERROR: Cannot connect to SMTP server. ***');
        console.error('Check your SMTP configuration variables:', error.message);
    } else {
        console.log(' Email transporter is configured and ready to send mail.');
    }
});


const sendEmail = async (options) => {
    try {
        const mailOptions = {
            // Use a custom sender name
            from: `ETHIO-BROKER-M4S <${process.env.SMTP_EMAIL_USER}>`, 
            to: options.email,
            subject: options.subject,
            html: options.message,
        };
    
        let info = await transporter.sendMail(mailOptions);
        
        console.log(`Email Sent! Message ID: ${info.messageId}`);
        return info; 

    } catch (err) {
        console.error('Failed to send email:', err);
        // Throw an error so the calling controller can handle the failure
        throw new Error(`Email sending failed for ${options.email}.`);
    }
};

module.exports = sendEmail;

