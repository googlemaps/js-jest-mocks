/**
 * Copyright 2022 Google LLC. All Rights Reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

/* eslint-disable @typescript-eslint/no-unused-vars */

import { MapsEventListener } from "../../maps/event/event";
import { __registerMockInstance } from "../../registry";

export class AdvancedMarkerElement
  extends HTMLElement
  implements google.maps.marker.AdvancedMarkerElement
{
  public anchorLeft: string | null;
  public anchorTop: string | null;
  public collisionBehavior: google.maps.CollisionBehavior;
  public content: Element;
  public gmpClickable: boolean;
  public gmpDraggable: boolean;
  public element: HTMLElement;
  public map: google.maps.Map;
  public title: string;
  public zIndex: number;

  private _position?:
    | google.maps.LatLng
    | google.maps.LatLngLiteral
    | google.maps.LatLngAltitude
    | google.maps.LatLngAltitudeLiteral
    | null;

  // The real getter always returns a LatLngAltitude. The mock returns the
  // value as it was set, so existing assertions on `position` keep working.
  public get position(): google.maps.LatLngAltitude | null {
    return (this._position ?? null) as google.maps.LatLngAltitude | null;
  }

  public set position(
    value:
      | google.maps.LatLng
      | google.maps.LatLngLiteral
      | google.maps.LatLngAltitude
      | google.maps.LatLngAltitudeLiteral
      | null
      | undefined
  ) {
    this._position = value;
  }

  public addListener = jest
    .fn()
    .mockImplementation(
      (
        eventName: string,
        handler: (
          this: AdvancedMarkerElement,
          event: google.maps.MapMouseEvent
        ) => void
      ): google.maps.MapsEventListener => MapsEventListener
    );

  constructor(options?: google.maps.marker.AdvancedMarkerElementOptions) {
    super();

    this.element = document.createElement("div");

    __registerMockInstance(this.constructor, this);
  }
}

customElements.define("gmp-advanced-marker", AdvancedMarkerElement);

AdvancedMarkerElement satisfies typeof google.maps.marker.AdvancedMarkerElement;
