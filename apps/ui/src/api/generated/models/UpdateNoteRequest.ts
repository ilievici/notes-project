/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Request model for updating a note.
 */
export type UpdateNoteRequest = {
  /**
   * Gets or sets the content of the note.
   */
  content?: string | null;
  /**
   * Gets or sets the ID of the lane this note belongs to.
   */
  laneId?: string | null;
  /**
   * Gets or sets the status of the note.
   */
  status?: string | null;
  /**
   * Gets or sets the tags associated with the note.
   */
  tags?: Array<string> | null;
};
