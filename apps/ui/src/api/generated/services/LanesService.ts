/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateLaneRequest } from "../models/CreateLaneRequest";
import type { LaneResponse } from "../models/LaneResponse";
import type { CancelablePromise } from "../core/CancelablePromise";
import { OpenAPI } from "../core/OpenAPI";
import { request as __request } from "../core/request";
export class LanesService {
  /**
   * Get all lanes
   * Retrieves all lanes ordered by their display order.
   * @returns LaneResponse OK
   * @throws ApiError
   */
  public static getAllLanes(): CancelablePromise<Array<LaneResponse>> {
    return __request(OpenAPI, {
      method: "GET",
      url: "/api/lanes",
      errors: {
        500: `Internal Server Error`,
      },
    });
  }
  /**
   * Create lane
   * Creates a new lane.
   * @param requestBody
   * @returns LaneResponse Created
   * @throws ApiError
   */
  public static createLane(
    requestBody: CreateLaneRequest,
  ): CancelablePromise<LaneResponse> {
    return __request(OpenAPI, {
      method: "POST",
      url: "/api/lanes",
      body: requestBody,
      mediaType: "application/json",
      errors: {
        400: `Bad Request`,
        500: `Internal Server Error`,
      },
    });
  }
  /**
   * Delete lane
   * Deletes a lane if it has no active notes.
   * @param id
   * @returns void
   * @throws ApiError
   */
  public static deleteLane(id: string): CancelablePromise<void> {
    return __request(OpenAPI, {
      method: "DELETE",
      url: "/api/lanes/{id}",
      path: {
        id: id,
      },
      errors: {
        409: `Conflict`,
        500: `Internal Server Error`,
      },
    });
  }
}
