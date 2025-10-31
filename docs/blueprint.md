# **App Name**: Istimara2025

## Core Features:

- Employee Information Input: Collect employee details such as name, department, job title, and other relevant information through user-friendly input fields.
- Job Satisfaction Measurement: Present questions related to job satisfaction with 'Yes'/'No' answer options, followed by a satisfaction level selection (Not satisfied, Medium, Good, Very good, Excellent).
- Additional Data Collection: Gather extra data about employees, including work period in the company/department, number of transfers within the company, and age group.
- Data Storage: Store all collected data securely in a Cloud Firestore database under the 'employeeSatisfaction2025' collection.
- Survey Submission and Confirmation: Enable users to submit their survey responses and display a confirmation message: 'Thank you for participating in the job satisfaction survey. Your data has been saved successfully.'
- Conditional Suggestion Box: When a user indicates dissatisfaction in the survey (e.g., by answering 'No' to a question), present them with a text field to provide suggestions for improvement. An LLM tool determines the optimal questions for specific input to maximize signal to the company.

## Style Guidelines:

- Primary color: Dark blue (#01012e) for trustworthiness and corporate identity.
- Background color: linear-gradient(135deg, #01012e, #0033cc) for a professional feel.
- White font for titles and buttons.
- Right-to-left interface to support Arabic language with a clear, single-column layout for ease of use. No navigation bar or additional menus.
- Use simple, professional icons to represent different sections and form elements.