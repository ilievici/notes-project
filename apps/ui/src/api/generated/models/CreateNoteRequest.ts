/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Request model for creating a new note.
 */
export type CreateNoteRequest = {
  /**
   * Gets or sets the content of the note.
   */
  content: string;
  /**
   * Gets or sets the tags associated with the note.
   */
  tags?: Array<string> | null;
};
