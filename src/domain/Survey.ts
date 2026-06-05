export interface Survey {
  /** The survey ID. */
  id: string;
  /** The survey title. */
  title: string;
  /** The survey description. */
  description: string;
  /** The time at which the survey was created, as a UNIX timestamp. */
  createdAt: number;
}