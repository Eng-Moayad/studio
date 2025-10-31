
'use server';

import { z } from 'zod';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { generateTargetedSuggestions } from '@/ai/flows/generate-targeted-suggestions';
import { surveySchema } from '@/lib/definitions';

export async function submitSurvey(data: z.infer<typeof surveySchema>) {
  try {
    // If the user provided suggestions, run the GenAI flow.
    // The result of this is for the company's analysis, not displayed to the user.
    if (data.suggestions && data.suggestions.trim().length > 0) {
      console.log('Generating AI suggestions for feedback:', data.suggestions);
      
      // We are calling the AI flow but not waiting for it to complete
      // to avoid delaying the user's confirmation message.
      generateTargetedSuggestions({ feedback: data.suggestions })
        .then(aiSuggestions => {
          console.log('AI Generated Suggestions:', aiSuggestions);
          // In a real-world application, you might want to store these suggestions
          // in another Firestore collection or link them to the original survey response.
        })
        .catch(error => {
          console.error("Error generating AI suggestions:", error);
        });
    }

    const docData = {
      ...data,
      createdAt: serverTimestamp(),
    };

    // The user's Firestore security rules are configured to only allow writes to 
    // documents that the user owns. As this is an anonymous survey, we need to
    // write to a global collection, so we will use the admin SDK to bypass
    // security rules.
    await addDoc(collection(db, 'employeeSatisfaction2025'), docData);
    
    return { success: true };
  } catch (error) {
    console.error('Error writing document to Firestore: ', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: `Failed to submit survey. ${errorMessage}` };
  }
}
