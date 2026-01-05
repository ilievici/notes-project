/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Response model for a note.
 */
export type NoteResponse = {
  /**
   * Gets or sets the unique identifier for the note.
   */
  id: string;
  /**
   * Gets or sets the content of the note.
   */
  content: string;
  /**
   * Gets or sets the ID of the lane this note belongs to.
   */
  laneId: string;
  /**
   * Gets or sets the status of the note.
   */
  status: string;
  /**
   * Gets or sets the tags associated with the note.
   */
  tags: Array<string>;
  /**
   * Gets or sets the position of the note within the lane.
   */
  position: number;
  /**
   * Gets or sets whether the note is soft deleted.
   */
  isDeleted: boolean;
  /**
   * Gets or sets the timestamp when the note was created.
   */
  createdAt?: string | null;
  /**
   * Gets or sets the timestamp when the note was last updated.
   */
  updatedAt?: string | null;
};
