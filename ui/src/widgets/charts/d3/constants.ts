// Copyright (C) 2024 The Android Open Source Project
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//      http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

/**
 * Default configuration constants for D3 charts.
 * Centralizes magic numbers for better maintainability.
 */

/** Default number of bins for histograms when not specified */
export const DEFAULT_HISTOGRAM_BINS = 20;

/** Bandwidth parameter for Epanechnikov kernel density estimation */
export const DEFAULT_KDE_BANDWIDTH = 0.5;

/** Number of sample points for kernel density estimation curves */
export const DEFAULT_KDE_SAMPLE_POINTS = 50;
