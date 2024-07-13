import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';

const BarChart = ({ data = [30, 40, 50, 60, 70, 45, 70, 50, 35, 52] }) => {
    const d3Container = useRef(null);

    useEffect(() => {
        if (data && d3Container.current) {
            const svg = d3.select(d3Container.current);
            svg.selectAll("*").remove();

            // Set up dimensions
            const margin = { top: 20, right: 20, bottom: 30, left: 40 };
            const width = 800 - margin.left - margin.right;
            const height = 400 - margin.top - margin.bottom;

            // Create scales
            const x = d3.scaleBand()
                .range([0, width])
                .padding(0.1);
            const y = d3.scaleLinear()
                .range([height, 0]);

            // Set domains
            x.domain(data.map((_, i) => i));
            y.domain([0, d3.max(data, d => d)]);



            const minValue = d3.min(data);
            const maxValue = d3.max(data);
            const colorScale = d3.scaleSequential()
                .domain([minValue, maxValue]) // Adjusted domain for smoother color flow
                .interpolator(d3.interpolateRainbow);

            // Append the rectangles for the bar chart
            svg.selectAll(".bar")
                .data(data)
                .enter().append("rect")
                .attr("class", "bar")
                .attr("x", (_, i) => x(i))
                .attr("width", x.bandwidth())
                .attr("y", d => y(d))
                .attr("height", d => height - y(d))
                .attr("fill", (_, i) => colorScale(i)); // Apply the color scale here

            // Add the x Axis
            svg.append("g")
                .attr("transform", `translate(0,${height})`)
                .call(d3.axisBottom(x));

            // Add the y Axis
            svg.append("g")
                .call(d3.axisLeft(y));
        }
    }, [data]);

    return (
        <svg
            ref={d3Container}
            width={800}
            height={400}
            style={{ marginRight: "0px", marginLeft: "0px" }}
        ></svg>
    );
};

export default BarChart;