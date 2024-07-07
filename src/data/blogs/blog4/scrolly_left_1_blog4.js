import React from 'react';
import * as d3 from 'd3';

function createBarChart(data, selector) {
    // Select the SVG element
    var svg = d3.select(selector);
    if (!svg.node()) {
        console.error("SVG element not found");
        return; // Exit if SVG wasn't found
    }
    var svg = d3.select(selector),
        margin = { top: 50, right: 20, bottom: 50, left: 80 },
        width = +svg.attr("width") - margin.left - margin.right,
        height = +svg.attr("height") - margin.top - margin.bottom;


    // set svg width to width of parent div
    // svg.attr("width", "100%");

    // Create the x and y scales
    var x = d3.scaleBand().rangeRound([0, width]).padding(0.1),
        y = d3.scaleLinear().rangeRound([height, 0]);

    // Create the x and y axes
    var xAxis = d3.axisBottom(x),
        yAxis = d3.axisLeft(y);

    // Append a 'g' element in which to place the bars
    var g = svg.append("g")
        .attr("transform", "translate(" + margin.left + "," + margin.top + ")");

    var dataArray = Object.keys(data).map(function (key) {
        return {
            month: key,
            performance: data[key]
        };
    });

    x.domain(dataArray.map(function (d) { return d.month; }));

    // y.domain([0, d3.max(data) * 1.1]); // Add 10% to the maximum data value

    // Set the domains of the scales
    y.domain([0, d3.max(dataArray, function (d) { return d.performance; }) * 1.1]);

    // Add the x-axis
    var xAxisG = g.append("g")
        .attr("class", "axis axis--x")
        .attr("transform", "translate(0," + height + ")")
        .call(xAxis);

    // Increase x-axis label size
    xAxisG.selectAll("text")
        .style("font-size", "18px");


    // Add the y-axis
    var yAxisG = g.append("g")
        .attr("class", "axis axis--y")
        .call(yAxis);

    // Increase y-axis label size
    yAxisG.selectAll("text")
        .style("font-size", "16px");


    // Add y-axis label
    svg.append("text")
        .attr("transform", "rotate(-90)")
        .attr("y", margin.left - 60)
        .attr("x", 0 - (height / 2))
        .attr("dy", "1em")
        .style("text-anchor", "middle")
        .style("font-size", "18px")
        .text("Performance");

    // Create the bars
    var bars = g.selectAll(".bar")
        .data(dataArray)
        .enter().append("rect")
        .attr("class", "bar")
        .attr("x", function (d) { return x(d.month); })
        .attr("y", function (d) { return height; })
        .attr("width", x.bandwidth())
        .attr("height", function (d) { return 0; })
        .style("fill", "#002F32")
        // .style("fill", "#035C67")
        .transition()
        .duration(1000)
        .delay(function (d, i) { return i * 100; })
        .attr("y", function (d) { return y(d.performance); })
        .attr("height", function (d) { return height - y(d.performance); });

    var totalDuration = 1000 + data.length * 100;
    // Add the final value at the top of each bar after the transitions have completed
    setTimeout(function () {
        bars.each(function (d) {
            g.append("text")
                .attr("class", "bar-value")
                .attr("x", x(d.month) + x.bandwidth() / 2)
                .attr("y", y(d.performance) - 5)
                .attr("text-anchor", "middle")
                .text(d.performance)
                .style("font-size", "14px")
                .style("font-weight", "bold");
        });
    }, totalDuration);

};


// const default_view_html_sc_1_blg4 = ReactDOMServer.renderToString(<default_view_sc_1_blg4 />);
// console.log(default_view_html_sc_1_blg4);

// Assuming response, main, fill_color, stroke_width, data_init, and data_lines are passed as parameters
const scrolly_events_sl_1_blg4 = (index, direction, selector) => {

    // default view
    if (index === 0 && direction === 'initial') {
        var data = { "3months": 0.76, "6months": 0.75, "9months": 0.77, "12months": 0.78 };
        return createBarChart(data, selector);
    }

    // --------------- index 0 down ---------------- //
    if (direction === 'down' && index === 0) {
        console.log("index 0 down");
        var svg = d3.select(selector);
        if (!svg.node()) {
            console.error("SVG element not found");
            return;
        }

        var bars = d3.selectAll(".bar")
            .style("fill", "#035C67")
    }
    // --------------- index 0 up ---------------- //
    else if (direction === 'up' && index === 0) {
        console.log("index 0 up");
    }

    // --------------- index 1 down ---------------- //
    if (direction === 'down' && index === 1) {
        console.log("index 1 down");
        var data = { "3months": 0.1, "6months": 0.5, "9months": 0.7, "12months": 0.8 };

        // Select the chart container using the selector
        var chartContainer = document.querySelector(selector);

        // Clear the chart container by removing its child elements
        while (chartContainer.firstChild) {
            chartContainer.removeChild(chartContainer.firstChild);
        }

        return createBarChart(data, selector);
    }

    // --------------- index 1 up ---------------- //
    else if (direction === 'up' && index === 1) {
        console.log("index 1 up");
    }

    // --------------- index 2 down ---------------- //
    else if (direction === 'down' && index === 2) {
        console.log("index 2 down");
    }

    // --------------- index 2 up ---------------- //
    else if (direction === 'up' && index === 2) {
        console.log("index 2 up");
    }
    // --------------- index 3 down ---------------- //
    else if (direction === 'down' && index === 3) {
        console.log("index 3 down");
    }

    // --------------- index 3 up ---------------- //
    else if (direction === 'up' && index === 3) {
        console.log("index 3 up");
    }
};

export { scrolly_events_sl_1_blg4 };