export interface Submission {
  /** The submission ID. */
  id: string;
  /** The ID of the survey that the submission belongs to. */
  surveyId: string;
  /** The timestamp of when the submission was submitted, as a UNIX timestamp. */
  submittedAt: number;
}