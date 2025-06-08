import { fail } from '@sveltejs/kit';
import type { Actions } from './$types'; 
import { Submission } from '$lib/server/models';
import { emailService } from '$lib/server/email';

export const actions: Actions = {
	default: async ({ request, getClientAddress }) => {
		const formData = await request.formData();
		
		// Extract all possible form fields
		const firstName = formData.get('firstName')?.toString();
		const lastName = formData.get('lastName')?.toString();
		const email = formData.get('email')?.toString();
		const phone = formData.get('phone')?.toString();
		const company = formData.get('company')?.toString();
		const revenue = formData.get('revenue')?.toString();
		const fundingType = formData.get('fundingType')?.toString();
		const message = formData.get('message')?.toString();
		const creditScore = formData.get('creditScore')?.toString();
		const negativeMarks = formData.get('negativeMarks')?.toString();
		const creditLimits = formData.get('creditLimits')?.toString();
		const creditUtilization = formData.get('creditUtilization')?.toString();
		
		// Check if this is an update (submission ID provided) or new submission
		const submissionId = formData.get('submissionId')?.toString();
		const stepType = formData.get('stepType')?.toString() || 'initial';
		
		try {
			if (submissionId) {
				// Update existing submission
				console.log(`Updating submission ${submissionId} with step: ${stepType}`);
				
				// First verify submission exists
				const existingSubmission = await Submission.findById(submissionId);
				if (!existingSubmission) {
					console.error(`Submission ${submissionId} not found - possible network issue on initial creation`);
					return fail(400, {
						error: 'Session expired or initial submission failed. Please restart the application.',
						resetForm: true,
						data: { submissionId }
					});
				}
				
				const updateData: any = {};
				
				// Add fields that are present
				if (firstName) updateData.firstName = firstName;
				if (lastName) updateData.lastName = lastName;
				if (email) updateData.email = email;
				if (phone) updateData.phone = phone;
				if (company) updateData.company = company;
				if (revenue) updateData.revenue = revenue;
				if (fundingType) updateData.fundingType = fundingType;
				if (message) updateData.message = message;
				if (creditScore) updateData.creditScore = creditScore;
				if (negativeMarks) updateData.negativeMarks = negativeMarks;
				if (creditLimits) updateData.creditLimits = creditLimits;
				if (creditUtilization) updateData.creditUtilization = creditUtilization;
				
				// Update the submission
				const updatedSubmission = await Submission.findByIdAndUpdate(
					submissionId,
					{ 
						...updateData,
						updatedAt: new Date()
					},
					{ new: true }
				);
				
				if (!updatedSubmission) {
					return fail(500, {
						error: 'Failed to update submission. Please try again.',
						data: { submissionId }
					});
				}
				
				console.log('Submission updated successfully:', updatedSubmission._id);
				
				return {
					success: true,
					message: `Step ${stepType} updated successfully`,
					submissionId: updatedSubmission._id.toString()
				};
				
			} else {
				// Create new submission (initial form step)
				console.log('Creating new submission...');
				
				// Validate required fields for initial submission
				if (!firstName || !lastName || !email || !company) {
					return fail(400, {
						error: 'Required fields are missing',
						data: { firstName, lastName, email, phone, company, revenue, fundingType, message }
					});
				}
				
				// Create new submission
				const newSubmission = new Submission({
					firstName,
					lastName,
					email,
					phone: phone || undefined,
					company,
					revenue: revenue || undefined,
					fundingType: fundingType || undefined,
					message: message || undefined,
					ipAddress: getClientAddress(),
					userAgent: request.headers.get('user-agent') || undefined,
					source: 'website'
				});
				
				const savedSubmission = await newSubmission.save();
				console.log('New submission created:', savedSubmission._id);
				
				// Send confirmation and notification emails
				try {
					const emailData = {
						firstName: savedSubmission.firstName,
						lastName: savedSubmission.lastName,
						email: savedSubmission.email,
						company: savedSubmission.company,
						submissionId: savedSubmission._id.toString(),
						revenue: savedSubmission.revenue,
						fundingType: savedSubmission.fundingType,
						message: savedSubmission.message,
						phone: savedSubmission.phone
					};
					
					// Send both emails asynchronously (don't wait for completion to avoid blocking user)
					emailService.sendAllEmails(emailData).then((results) => {
						console.log('Email sending results:', results);
						if (results.confirmation.success) {
							console.log('✅ Confirmation email sent to:', savedSubmission.email);
						} else {
							console.error('❌ Failed to send confirmation email:', results.confirmation.error);
						}
						
						if (results.internal.success) {
							console.log('✅ Internal notification sent');
						} else {
							console.error('❌ Failed to send internal notification:', results.internal.error);
						}
					}).catch((error) => {
						console.error('Email service error:', error);
					});
					
				} catch (emailError) {
					// Log email errors but don't block the submission response
					console.error('Email sending failed:', emailError);
				}
				
				return {
					success: true,
					message: 'Initial submission created successfully',
					submissionId: savedSubmission._id.toString()
				};
			}
			
		} catch (error) {
			console.error('Database error:', error);
			return fail(500, {
				error: 'Failed to save submission',
				data: { firstName, lastName, email, phone, company, revenue, fundingType, message, creditScore, negativeMarks, creditLimits, creditUtilization }
			});
		}
	}
};
