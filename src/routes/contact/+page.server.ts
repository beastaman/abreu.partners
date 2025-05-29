import { fail } from '@sveltejs/kit';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request }) => {
		const formData = await request.formData();
		
		const firstName = formData.get('firstName')?.toString();
		const lastName = formData.get('lastName')?.toString();
		const email = formData.get('email')?.toString();
		const phone = formData.get('phone')?.toString();
		const company = formData.get('company')?.toString();
		const revenue = formData.get('revenue')?.toString();
		const fundingType = formData.get('fundingType')?.toString();
		const message = formData.get('message')?.toString();
		
		// Log the form data
		console.log({
			firstName,
			lastName,
			email,
			phone,
			company,
			revenue,
			fundingType,
			message
		});
		
		// You could add validation here
		if (!firstName || !lastName || !email || !company) {
			return fail(400, {
				error: 'Required fields are missing',
				data: { firstName, lastName, email, phone, company, revenue, fundingType, message }
			});
		}
		
		return {
			success: true,
			message: 'Form submitted successfully'
		};
	}
};
