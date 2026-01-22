
import React, { useRef, useEffect, memo } from "react";
import * as d3 from "d3";

const TankD3 = memo(({ id, x, y, color, label, level, flow, onConnectorStart, onConnectorEnd }) => {
    const ref = useRef();
    const width = 120;
    const height = 150;
    const centerX = width / 2;
    const centerY = height / 2;

    useEffect(() => {
        const svg = d3.select(ref.current);
        svg.selectAll(".d3-element").remove();

        const safeLevel = Math.max(0, Math.min(100, level));
        const fillHeight = (safeLevel / 100) * height;

        svg.append("rect")
            .attr("class", "d3-element")
            .attr("x", 0)
            .attr("y", 0)
            .attr("width", width)
            .attr("height", height)
            .attr("rx", 10)
            .attr("stroke", "#333")
            .attr("fill", "#e0e0e0");

        svg.append("rect")
            .attr("class", "d3-element")
            .attr("x", 0)
            .attr("y", height)
            .attr("width", width)
            .attr("height", 0)
            .attr("fill", color)
            .attr("opacity", 0.7)
            .transition()
            .duration(1000)
            .ease(d3.easeCubicInOut)
            .attr("y", height - fillHeight)
            .attr("height", fillHeight);

        svg.append("text")
            .attr("class", "d3-element")
            .attr("x", width / 2)
            .attr("y", -10)
            .attr("text-anchor", "middle")
            .attr("fill", "#003366")
            .attr("font-size", 14)
            .attr("font-weight", "600")
            .text(label);

        let tooltip = svg.select("#tooltip");
        if (tooltip.empty()) {
            tooltip = svg.append("g").attr("id", "tooltip").style("pointer-events", "none");
            tooltip.append("rect").attr("fill", "#fff").attr("stroke", "#ccc").attr("rx", 4).attr("ry", 4).attr("width", 140).attr("height", 30).attr("opacity", 0.9);
            tooltip.append("text").attr("x", 5).attr("y", 20).attr("fill", "#222").attr("font-size", 12).attr("id", "tooltip-text");
            tooltip.style("display", "none");
        }

        svg.on("mousemove", (event) => {
            const [mouseX, mouseY] = d3.pointer(event);
            tooltip.style("display", null)
                .attr("transform", `translate(${mouseX + 10}, ${mouseY - 20})`);
            svg.select("#tooltip-text")
                .text(`Level: ${level.toFixed(1)}% | Flow: ${flow.toFixed(0)} L/min`);
        }).on("mouseout", () => {
            tooltip.style("display", "none");
        });

    }, [level, flow, color, label]);

    return (
        <g ref={ref} transform={`translate(${x}, ${y})`}>
            <circle
                cx={centerX}
                cy={centerY}
                className="connector-anchor"
                onMouseDown={(e) => {
                    e.stopPropagation();
                    onConnectorStart(id, x + centerX, y + centerY);
                }}
                onMouseUp={(e) => {
                    e.stopPropagation();
                    onConnectorEnd(id, x + centerX, y + centerY);
                }}
            />
        </g>
    );
});

export default TankD3;