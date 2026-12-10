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

import { initialize } from "../../index";

test("street view panorama is mocked", () => {
  initialize();
  expect(new google.maps.StreetViewPanorama(null)).toBeTruthy();
});

test("street view panorama returns a default point of view", () => {
  initialize();
  const panorama = new google.maps.StreetViewPanorama(
    document.createElement("div")
  );

  expect(panorama.getPov()).toEqual({ heading: 0, pitch: 0 });
  expect(panorama.getPhotographerPov()).toEqual({ heading: 0, pitch: 0 });
});
