import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';

export function RecursionTree({ data, activeNodeId }) {
  const containerRef = useRef(null);
  const svgRef = useRef(null);

  useEffect(() => {
    if (!data || !svgRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const containerWidth = container.clientWidth || 800;
    const containerHeight = container.clientHeight || 400;

    // Count nodes to decide sizing
    const root = d3.hierarchy(data);
    const nodeCount = root.descendants().length;
    const depth = root.height;

    // Dynamic sizing based on tree complexity
    const width = Math.max(containerWidth, nodeCount * 60);
    const height = Math.max(containerHeight, (depth + 1) * 90);
    const margin = { top: 30, right: 40, bottom: 30, left: 40 };

    // Clear previous
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    svg
      .attr('width', width)
      .attr('height', height);

    // Add zoom & pan
    const g = svg.append('g');

    const zoom = d3.zoom()
      .scaleExtent([0.3, 3])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
      });

    svg.call(zoom);

    // Compute tree layout
    const treeLayout = d3.tree()
      .size([width - margin.left - margin.right, height - margin.top - margin.bottom])
      .separation((a, b) => a.parent === b.parent ? 1.2 : 2);

    treeLayout(root);

    const innerG = g.append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Links with curved paths
    innerG.selectAll('.link')
      .data(root.links())
      .join('path')
      .attr('class', 'link')
      .attr('d', d3.linkVertical()
        .x(d => d.x)
        .y(d => d.y)
      )
      .style('fill', 'none')
      .style('stroke', d => {
        if (d.target.data.id === activeNodeId || d.source.data.id === activeNodeId) {
          return '#38bdf8';
        }
        return '#334155';
      })
      .style('stroke-width', d => {
        if (d.target.data.id === activeNodeId || d.source.data.id === activeNodeId) {
          return 2.5;
        }
        return 1.5;
      })
      .style('stroke-opacity', d => {
        if (d.target.data.id === activeNodeId || d.source.data.id === activeNodeId) {
          return 1;
        }
        return 0.5;
      });

    // Nodes
    const node = innerG.selectAll('.node')
      .data(root.descendants())
      .join('g')
      .attr('class', 'node')
      .attr('transform', d => `translate(${d.x},${d.y})`);

    // Node Circle - glow effect for active
    node.filter(d => d.data.id === activeNodeId)
      .append('circle')
      .attr('r', 22)
      .style('fill', 'none')
      .style('stroke', '#0ea5e9')
      .style('stroke-width', 1)
      .style('opacity', 0.4);

    // Node circles
    node.append('circle')
      .attr('r', d => d.data.id === activeNodeId ? 16 : 12)
      .style('fill', d => {
        if (d.data.id === activeNodeId) return '#0ea5e9';
        if (d.children) return '#1e293b';
        return '#0f172a';
      })
      .style('stroke', d => {
        if (d.data.id === activeNodeId) return '#7dd3fc';
        return '#475569';
      })
      .style('stroke-width', d => d.data.id === activeNodeId ? 2.5 : 1.5);

    // Node labels - position above node
    node.append('text')
      .attr('dy', d => d.children ? -20 : 22)
      .attr('text-anchor', 'middle')
      .text(d => d.data.label)
      .style('fill', d => d.data.id === activeNodeId ? '#7dd3fc' : '#94a3b8')
      .style('font-size', d => d.data.id === activeNodeId ? '11px' : '9px')
      .style('font-weight', d => d.data.id === activeNodeId ? '700' : '500')
      .style('font-family', 'ui-monospace, SFMono-Regular, monospace');

    // Fit the tree to the container initially
    const bounds = g.node().getBBox();
    if (bounds.width > 0 && bounds.height > 0) {
      const scale = Math.min(
        containerWidth / (bounds.width + 40),
        containerHeight / (bounds.height + 40),
        1.5
      );
      const translateX = (containerWidth - bounds.width * scale) / 2 - bounds.x * scale;
      const translateY = (containerHeight - bounds.height * scale) / 2 - bounds.y * scale;

      svg.call(zoom.transform, d3.zoomIdentity.translate(translateX, translateY).scale(scale));
    }

  }, [data, activeNodeId]);

  return (
    <div ref={containerRef} className="w-full h-full overflow-hidden bg-slate-900/50 rounded-xl relative border border-slate-700/50">
      <svg ref={svgRef} className="w-full h-full" />
      {!data && (
        <div className="absolute inset-0 flex items-center justify-center text-slate-500 text-sm">
          Awaiting tree data...
        </div>
      )}
      {/* Zoom hint */}
      <div className="absolute bottom-2 right-2 text-[10px] text-slate-600 bg-slate-900/80 px-2 py-1 rounded pointer-events-none">
        Scroll to zoom • Drag to pan
      </div>
    </div>
  );
}
