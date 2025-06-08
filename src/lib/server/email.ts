import nodemailer from 'nodemailer';
import { env } from '$env/dynamic/private';

// Email configuration
const transporter = nodemailer.createTransport({
	host: env.SMTP_HOST || 'mail.privateemail.com',
	port: parseInt(env.SMTP_PORT || '587'),
	secure: false, // true for 465, false for other ports
	auth: {
		user: env.SMTP_USER,
		pass: env.SMTP_PASS,
	},
});

// Email templates
export const emailTemplates = {
	confirmationEmail: (data: {
		firstName: string;
		lastName: string;
		email: string;
		company: string;
		submissionId: string;
		revenue?: string;
		fundingType?: string;
		message?: string;
	}) => ({
		subject: 'Application Received - Abreu & Partners',
		html: `
			<!DOCTYPE html>
			<html lang="en">
			<head>
				<meta charset="UTF-8">
				<meta name="viewport" content="width=device-width, initial-scale=1.0">
				<title>Application Received</title>
				<style>
					body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
					.container { max-width: 600px; margin: 0 auto; padding: 20px; }
					.header { background: linear-gradient(135deg, #1e40af, #3b82f6); color: white; padding: 30px 20px; text-align: center; border-radius: 8px 8px 0 0; }
					.content { background: #f8fafc; padding: 30px 20px; border-radius: 0 0 8px 8px; }
					.info-box { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #10b981; }
					.footer { text-align: center; margin-top: 30px; color: #64748b; font-size: 14px; }
					.highlight { color: #10b981; font-weight: bold; }
					.submission-id { background: #e2e8f0; padding: 10px; border-radius: 4px; font-family: monospace; word-break: break-all; }
				</style>
			</head>
			<body>
				<div class="container">
					<div class="header">
						<h1>Application Received Successfully!</h1>
						<p>Thank you for choosing Abreu & Partners</p>
					</div>
					<div class="content">
						<p>Dear ${data.firstName} ${data.lastName},</p>
						
						<p>We've successfully received your funding application for <strong>${data.company}</strong>. Our team will review your submission and get back to you within <span class="highlight">24 hours</span>.</p>
						
						<div class="info-box">
							<h3>Application Details:</h3>
							<p><strong>Submission ID:</strong> <span class="submission-id">${data.submissionId}</span></p>
							<p><strong>Company:</strong> ${data.company}</p>
							<p><strong>Contact Email:</strong> ${data.email}</p>
							${data.revenue ? `<p><strong>Annual Revenue:</strong> ${data.revenue}</p>` : ''}
							${data.fundingType ? `<p><strong>Funding Type:</strong> ${data.fundingType}</p>` : ''}
							${data.message ? `<p><strong>Additional Notes:</strong> ${data.message}</p>` : ''}
						</div>
						
						<h3>What's Next?</h3>
						<ul>
							<li>Our funding specialists will review your application</li>
							<li>We'll contact you within 24 hours to discuss your options</li>
							<li>If you have questions, call us at <strong>(781) 874-4380</strong></li>
						</ul>
						
						<p>We're excited to help you secure the funding your business needs to grow and succeed!</p>
						
						<p>Best regards,<br>
						<strong>The Abreu & Partners Team</strong></p>
					</div>
					<div class="footer">
						<p>Abreu & Partners | Business Funding Solutions</p>
						<p>Email: info@abreu.partners | Phone: (781) 874-4380</p>
						<p>This is an automated confirmation email. Please do not reply to this message.</p>
					</div>
				</div>
			</body>
			</html>
		`,
		text: `
Application Received - Abreu & Partners

Dear ${data.firstName} ${data.lastName},

We've successfully received your funding application for ${data.company}. Our team will review your submission and get back to you within 24 hours.

Application Details:
- Submission ID: ${data.submissionId}
- Company: ${data.company}
- Contact Email: ${data.email}
${data.revenue ? `- Annual Revenue: ${data.revenue}` : ''}
${data.fundingType ? `- Funding Type: ${data.fundingType}` : ''}
${data.message ? `- Additional Notes: ${data.message}` : ''}

What's Next?
- Our funding specialists will review your application
- We'll contact you within 24 hours to discuss your options
- If you have questions, call us at (781) 874-4380

We're excited to help you secure the funding your business needs to grow and succeed!

Best regards,
The Abreu & Partners Team

---
Abreu & Partners | Business Funding Solutions
Email: info@abreu.partners | Phone: (781) 874-4380
This is an automated confirmation email.
		`
	}),
	
	internalNotification: (data: {
		firstName: string;
		lastName: string;
		email: string;
		company: string;
		submissionId: string;
		revenue?: string;
		fundingType?: string;
		message?: string;
		phone?: string;
	}) => ({
		subject: `New Application: ${data.company} - ${data.firstName} ${data.lastName}`,
		html: `
			<!DOCTYPE html>
			<html lang="en">
			<head>
				<meta charset="UTF-8">
				<meta name="viewport" content="width=device-width, initial-scale=1.0">
				<title>New Application Received</title>
				<style>
					body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
					.container { max-width: 600px; margin: 0 auto; padding: 20px; }
					.header { background: #dc2626; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
					.content { background: #f8fafc; padding: 20px; border-radius: 0 0 8px 8px; }
					.info-box { background: white; padding: 15px; border-radius: 8px; margin: 15px 0; border-left: 4px solid #dc2626; }
					.urgent { color: #dc2626; font-weight: bold; }
					.submission-id { background: #e2e8f0; padding: 8px; border-radius: 4px; font-family: monospace; }
				</style>
			</head>
			<body>
				<div class="container">
					<div class="header">
						<h1>🚨 New Application Received</h1>
						<p class="urgent">Action Required Within 24 Hours</p>
					</div>
					<div class="content">
						<div class="info-box">
							<h3>Client Information:</h3>
							<p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
							<p><strong>Company:</strong> ${data.company}</p>
							<p><strong>Email:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
							${data.phone ? `<p><strong>Phone:</strong> <a href="tel:${data.phone}">${data.phone}</a></p>` : ''}
						</div>
						
						<div class="info-box">
							<h3>Application Details:</h3>
							<p><strong>Submission ID:</strong> <span class="submission-id">${data.submissionId}</span></p>
							${data.revenue ? `<p><strong>Annual Revenue:</strong> ${data.revenue}</p>` : ''}
							${data.fundingType ? `<p><strong>Funding Type:</strong> ${data.fundingType}</p>` : ''}
							${data.message ? `<p><strong>Message:</strong><br>${data.message}</p>` : ''}
						</div>
						
						<div class="info-box">
							<h3>Next Steps:</h3>
							<ul>
								<li>Review the application details</li>
								<li>Contact the client within 24 hours</li>
								<li>Update the submission status in the system</li>
							</ul>
						</div>
					</div>
				</div>
			</body>
			</html>
		`,
		text: `
New Application Received - Action Required

Client Information:
- Name: ${data.firstName} ${data.lastName}
- Company: ${data.company}
- Email: ${data.email}
${data.phone ? `- Phone: ${data.phone}` : ''}

Application Details:
- Submission ID: ${data.submissionId}
${data.revenue ? `- Annual Revenue: ${data.revenue}` : ''}
${data.fundingType ? `- Funding Type: ${data.fundingType}` : ''}
${data.message ? `- Message: ${data.message}` : ''}

Next Steps:
- Review the application details
- Contact the client within 24 hours
- Update the submission status in the system
		`
	})
};

// Email service functions
export const emailService = {
	// Send confirmation email to the client
	async sendConfirmationEmail(data: {
		firstName: string;
		lastName: string;
		email: string;
		company: string;
		submissionId: string;
		revenue?: string;
		fundingType?: string;
		message?: string;
	}) {
		try {
			const template = emailTemplates.confirmationEmail(data);
			
			const mailOptions = {
				from: `"Abreu & Partners" <${env.SMTP_FROM || env.SMTP_USER}>`,
				to: data.email,
				subject: template.subject,
				html: template.html,
				text: template.text,
			};

			const result = await transporter.sendMail(mailOptions);
			console.log('Confirmation email sent successfully:', result.messageId);
			return { success: true, messageId: result.messageId };
		} catch (error) {
			console.error('Failed to send confirmation email:', error);
			return { success: false, error: error instanceof Error ? error.message : 'Unknown error occurred' };
		}
	},

	// Send internal notification to the team
	async sendInternalNotification(data: {
		firstName: string;
		lastName: string;
		email: string;
		company: string;
		submissionId: string;
		revenue?: string;
		fundingType?: string;
		message?: string;
		phone?: string;
	}) {
		try {
			const template = emailTemplates.internalNotification(data);
			
			const mailOptions = {
				from: `"Abreu & Partners Website" <${env.SMTP_FROM || env.SMTP_USER}>`,
				to: env.INTERNAL_EMAIL || 'info@abreu.partners',
				subject: template.subject,
				html: template.html,
				text: template.text,
			};

			const result = await transporter.sendMail(mailOptions);
			console.log('Internal notification sent successfully:', result.messageId);
			return { success: true, messageId: result.messageId };
		} catch (error) {
			console.error('Failed to send internal notification:', error);
			return { success: false, error: error instanceof Error ? error.message : 'Unknown error occurred' };
		}
	},

	// Send both emails
	async sendAllEmails(data: {
		firstName: string;
		lastName: string;
		email: string;
		company: string;
		submissionId: string;
		revenue?: string;
		fundingType?: string;
		message?: string;
		phone?: string;
	}) {
		const results = {
			confirmation: { success: false as boolean, error: null as string | null, messageId: null as string | null },
			internal: { success: false as boolean, error: null as string | null, messageId: null as string | null }
		};

		// Send confirmation email to client
		const confirmationResult = await this.sendConfirmationEmail(data);
		results.confirmation = {
			success: confirmationResult.success,
			error: confirmationResult.success ? null : (confirmationResult.error || 'Unknown error'),
			messageId: confirmationResult.success ? (confirmationResult.messageId || null) : null
		};

		// Send internal notification
		const internalResult = await this.sendInternalNotification(data);
		results.internal = {
			success: internalResult.success,
			error: internalResult.success ? null : (internalResult.error || 'Unknown error'),
			messageId: internalResult.success ? (internalResult.messageId || null) : null
		};

		return results;
	}
};

// Verify email configuration
export async function verifyEmailConfig() {
	try {
		await transporter.verify();
		console.log('Email configuration verified successfully');
		return true;
	} catch (error) {
		console.error('Email configuration verification failed:', error);
		return false;
	}
}
