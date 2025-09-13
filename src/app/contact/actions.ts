'use server';

import * as z from 'zod';

const formSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
});

type FormState = {
  success: boolean;
  message?: string;
};

export async function handleContactForm(
  values: z.infer<typeof formSchema>
): Promise<FormState> {
  const parsed = formSchema.safeParse(values);

  if (!parsed.success) {
    return { success: false, message: 'Invalid form data.' };
  }

  try {
    // In a real application, you would send an email, save to a database, etc.
    // For this example, we'll just log the data and simulate a delay.
    console.log('New contact form submission:');
    console.log('Name:', parsed.data.name);
    console.log('Email:', parsed.data.email);
    console.log('Message:', parsed.data.message);

    await new Promise(resolve => setTimeout(resolve, 1000));

    return { success: true };
  } catch (error) {
    console.error('Error handling contact form:', error);
    return { success: false, message: 'An unexpected error occurred.' };
  }
}
