/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateNoteRequest } from "../models/CreateNoteRequest";
import type { NoteResponse } from "../models/NoteResponse";
import type { UpdateNoteRequest } from "../models/UpdateNoteRequest";
import type { CancelablePromise } from "../core/CancelablePromise";
import { OpenAPI } from "../core/OpenAPI";
import { request as __request } from "../core/request";
export class NotesService {
  /**
   * Get all notes
   * Retrieves all notes that are not deleted.
   * @returns NoteResponse OK
   * @throws ApiError
   */
  public static getAllNotes(): CancelablePromise<Array<NoteResponse>> {
    return __request(OpenAPI, {
      method: "GET",
      url: "/api/notes",
      errors: {
        500: `Internal Server Error`,
      },
    });
  }
  /**
   * Create note
   * Creates a new note.
   * @param requestBody
   * @returns NoteResponse Created
   * @throws ApiError
   */
  public static createNote(
    requestBody: CreateNoteRequest,
  ): CancelablePromise<NoteResponse> {
    return __request(OpenAPI, {
      method: "POST",
      url: "/api/notes",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad Request`,
        500: `Internal Server Error`,
      },
    });
  }
  /**
   * Update note
   * Updates an existing note.
   * @param id
   * @param requestBody
   * @returns NoteResponse OK
   * @throws ApiError
   */
  public static updateNote(
    id: string,
    requestBody: UpdateNoteRequest,
  ): CancelablePromise<NoteResponse> {
    return __request(OpenAPI, {
      method: "PATCH",
      url: "/api/notes/{id}",
      path: {
        id: id,
      },
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad Request`,
        404: `Not Found`,
        500: `Internal Server Error`,
      },
    });
  }
}
