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

import m from 'mithril';
import {Chart} from './charts/d3/charts/chart';
import {RENDERERS} from './charts/d3/charts/registry';
import {ChartSpec} from './charts/d3/data/types';
import {Spinner} from './spinner';

export interface ChartWidgetAttrs {
  chart: Chart;
  onRemove?: () => void;
  onDuplicate?: () => void;
}

export const ChartWidget: m.Component<ChartWidgetAttrs> = {
  oncreate({dom, attrs}) {
    const svg = dom.querySelector('svg') as SVGElement;
    const rendererFactory = RENDERERS[attrs.chart.spec.type];

    if (rendererFactory === undefined) {
      console.error(`No renderer for chart type: ${attrs.chart.spec.type}`);
      return;
    }

    // Create a new renderer instance for this chart to avoid callback collision
    const renderer = rendererFactory();

    attrs.chart.onDataChange = () => {
      attrs.chart.render(svg, renderer);
      m.redraw();
    };

    attrs.chart.onFilterStateChange = () => {
      m.redraw();
    };

    attrs.chart.render(svg, renderer);
  },

  onremove({attrs}) {
    attrs.chart.destroy();
  },

  view({attrs}) {
    const {chart} = attrs;
    const title = getChartTitle(chart.spec);
    const hasActiveFilter = chart.hasActiveFilters();

    return m('.chart-container', [
      m(`.chart-header${hasActiveFilter ? '.has-active-filter' : ''}`, [
        m('span.chart-title', title),
        m('.chart-actions', [
          attrs.onDuplicate !== undefined &&
            m(
              'button',
              {
                onclick: attrs.onDuplicate,
              },
              'Duplicate',
            ),
          attrs.onRemove !== undefined &&
            m(
              'button',
              {
                onclick: attrs.onRemove,
              },
              '×',
            ),
        ]),
      ]),
      m('svg.chart-canvas'),
      chart.isLoading() && m('.chart-loading', m(Spinner)),
    ]);
  },
};

function getChartTitle(spec: ChartSpec): string {
  switch (spec.type) {
    case 'bar':
      return `${spec.y} by ${spec.x}`;
    case 'histogram':
      return `Histogram: ${spec.x}`;
    case 'cdf':
      return `CDF: ${spec.x}`;
    case 'scatter':
      return `${spec.y} vs ${spec.x}`;
    case 'boxplot':
      return `Boxplot: ${spec.y} by ${spec.x}`;
    case 'heatmap':
      return `Heatmap: ${spec.value} by ${spec.x} × ${spec.y}`;
    case 'line':
      return `Line: ${spec.y} vs ${spec.x}`;
    case 'donut':
      return `Donut: ${spec.value} by ${spec.category}`;
    case 'violin':
      return `Violin: ${spec.y} by ${spec.x}`;
  }
}
