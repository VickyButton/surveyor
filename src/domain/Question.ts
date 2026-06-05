type InputType = 'text' | 'radio' | 'checkbox';

export interface Question {
  /** The question ID. */
  id: string;
  /** The ID of the survey that the question belongs to. */
  surveyId: string;
  /** The order of the question within the survey. */
  order: number;
  /** The question input type. */
  type: InputType;
  /** The question prompt text. */
  text: string;
  /** Whether or not the question is required. */
  isRequired: boolean;
  /** The options available for picking, if question is radio or checkbox. */
  options?: string[];
}