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

import * as d3 from 'd3';

/**
 * Type aliases for common D3 selection types.
 * These reduce verbosity and make type assertions clearer.
 *
 * D3's selection types have 4 generic parameters:
 * - GElement: The type of element being selected
 * - Datum: The type of data bound to the element
 * - PElement: The type of parent element
 * - PDatum: The type of data bound to the parent
 *
 * For most chart rendering, we use (unknown, null, undefined) for the last 3.
 */

export type D3SVGSelection = d3.Selection<
  SVGSVGElement,
  unknown,
  null,
  undefined
>;

export type D3GroupSelection = d3.Selection<
  SVGGElement,
  unknown,
  null,
  undefined
>;

/**
 * Helper function to safely cast an SVG element to a D3 SVG selection.
 *
 * Note: This uses a double cast (as unknown as T) because D3's type system
 * is very strict about element types. When we select an SVGElement from the DOM,
 * D3 doesn't know if it's specifically an SVGSVGElement, so we need to assert it.
 *
 * This is safe when you know the element type at runtime (e.g., from oncreate).
 */
export function selectSVG(element: SVGElement): D3SVGSelection {
  return d3.select(element) as unknown as D3SVGSelection;
}

/**
 * Helper function to safely cast an SVG group element to a D3 group selection.
 */
export function selectGroup(element: SVGGElement): D3GroupSelection {
  return d3.select(element) as unknown as D3GroupSelection;
}

/**
 * Helper function to clear a D3 brush on a group selection.
 *
 * This wraps the type casting needed because g.select('.brush') returns a selection
 * with different generic parameters than brush.clear() expects.
 *
 * @param brush - The D3 brush instance
 * @param g - The parent group selection containing the brush
 */
export function clearBrush(
  brush: d3.BrushBehavior<unknown>,
  g: D3GroupSelection,
): void {
  brush.clear(g.select('.brush') as unknown as D3GroupSelection);
}
