import React from 'react';
import * as d3 from 'd3';

function createBarChart(data, selector, svg) {
    // Select the SVG element

    // Define margins
    var margin = { top: 50, right: 20, bottom: 50, left: 80 };

    // Get the original width and height from the SVG attributes
    var originalWidth = +svg.attr("width");
    var originalHeight = +svg.attr("height");

    // Calculate the width and height considering the margins
    var width = originalWidth - margin.left - margin.right;
    var height = originalHeight - margin.top - margin.bottom;


    // set svg width to width of parent div
    // svg.attr("width", "100%");

    // Create the x and y scales
    var x = d3.scaleBand().rangeRound([0, width]).padding(0.1),
        y = d3.scaleLinear().rangeRound([height, 0]);

    // Create the x and y axes
    var xAxis = d3.axisBottom(x),
        yAxis = d3.axisLeft(y);

    // fill svg with white color
    svg.append("rect")
        .attr("width", "100%")
        .attr("height", "100%")
        .attr("fill", "white");
        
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
        .attr("height", function (d) { return Math.max(0, height - y(d.performance)); });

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



// Assuming response, main, fill_color, stroke_width, data_init, and data_lines are passed as parameters
const scrolly_events_sl_1_blg4 = (index, direction, selector) => {

    let element = document.querySelector('#figure_lside');
    let width_figure = element.clientWidth;
    let height_figure = element.clientHeight;

    // default view
    if (index === 0 && direction === 'initial') {
        var data = { "3months": 0.76, "6months": 0.75, "9months": 0.77, "12months": 0.78 };

        // default view
        if (d3.select(selector).select("svg").empty()) {
            // console.log("svg does not exist");

            // Proceed to create the SVG with these dimensions
            let svg = d3.select(selector).append('svg')
                .attr('width', width_figure)
                .attr('height', height_figure);
            return createBarChart(data, selector, svg);

        } else {
            // console.log("svg exists");
        }
    } else {
        // console.log("initial view not triggered");
    }



    // --------------- index 0 down ---------------- //
    if (direction === 'down' && index === 0) {
        // console.log("index 0 down");
        let svg = d3.select(selector).select("svg");

        if (!svg.node()) {
            console.error("SVG element not found");
            return;
        }

        var bars = d3.selectAll(".bar")
            .style("fill", "#035C67")
    }
    // --------------- index 0 up ---------------- //
    else if (direction === 'up' && index === 0) {
        // console.log("index 0 up");
        let svg = d3.select(selector).select("svg");
    }

    // --------------- index 1 down ---------------- //
    if (direction === 'down' && index === 1) {
        // console.log("index 1 down");

        // console.log(selector)
        // Select the chart container using the selector
        var chartContainer = document.querySelector(selector);

        // Clear the chart container by removing its child elements
        while (chartContainer.firstChild) {
            chartContainer.removeChild(chartContainer.firstChild);
        }

        // Proceed to create the SVG with these dimensions
        let svg = d3.select(selector).append('svg')
            .attr('width', width_figure)
            .attr('height', height_figure);
        var data = { "3months": 0.1, "6months": 0.5, "9months": 0.7, "12months": 0.8 };


        return createBarChart(data, selector, svg);
    }

    // --------------- index 1 up ---------------- //
    else if (direction === 'up' && index === 1) {
        // console.log("index 1 up");
        let svg = d3.select(selector).select("svg");
    }

    // --------------- index 2 down ---------------- //
    else if (direction === 'down' && index === 2) {
        // console.log("index 2 down");

        // empty the svg
        d3.select(selector).select("svg").remove();

        // Define margins
        var margin = { top: 10, right: 30, bottom: 30, left: 80 };

        // Calculate the width and height considering the margins
        var width = width_figure - margin.left - margin.right;
        var height = height_figure - margin.top - margin.bottom;


        // Proceed to create the SVG with these dimensions
        let svg = d3.select(selector).append('svg')
            .attr('width', width + margin.left + margin.right)
            .attr('height', height + margin.top + margin.bottom)
            .append("g")
            .attr("transform",
                "translate(" + margin.left + "," + margin.top + ")");


        var data = [
            { "GrLivArea": 1710, "SalePrice": 208500 },
            { "GrLivArea": 1262, "SalePrice": 181500 },
            { "GrLivArea": 1786, "SalePrice": 223500 },
            { "GrLivArea": 1717, "SalePrice": 140000 },
            { "GrLivArea": 2198, "SalePrice": 250000 },
            { "GrLivArea": 1362, "SalePrice": 143000 },
            { "GrLivArea": 1694, "SalePrice": 307000 },
            { "GrLivArea": 2090, "SalePrice": 200000 },
            { "GrLivArea": 1774, "SalePrice": 129900 },
            { "GrLivArea": 1077, "SalePrice": 118000 },
            { "GrLivArea": 1040, "SalePrice": 129500 },
            { "GrLivArea": 2324, "SalePrice": 345000 },
            { "GrLivArea": 912, "SalePrice": 144000 },
            { "GrLivArea": 1494, "SalePrice": 279500 },
            { "GrLivArea": 1253, "SalePrice": 157000 },
            { "GrLivArea": 854, "SalePrice": 132000 },
            { "GrLivArea": 1004, "SalePrice": 149000 },
            { "GrLivArea": 1296, "SalePrice": 90000 },
            { "GrLivArea": 1114, "SalePrice": 159000 },
            { "GrLivArea": 1339, "SalePrice": 139000 },
            { "GrLivArea": 2376, "SalePrice": 325300 },
            { "GrLivArea": 1108, "SalePrice": 139400 },
            { "GrLivArea": 1795, "SalePrice": 230000 },
            { "GrLivArea": 1060, "SalePrice": 129900 },
            { "GrLivArea": 1600, "SalePrice": 154000 },
            { "GrLivArea": 900, "SalePrice": 256300 },
            { "GrLivArea": 1704, "SalePrice": 134800 },
            { "GrLivArea": 1600, "SalePrice": 306000 },
            { "GrLivArea": 520, "SalePrice": 92000 },
            { "GrLivArea": 1317, "SalePrice": 110000 },
            { "GrLivArea": 1228, "SalePrice": 179900 },
            { "GrLivArea": 1234, "SalePrice": 120500 },
            { "GrLivArea": 1700, "SalePrice": 394432 },
            { "GrLivArea": 1561, "SalePrice": 136000 },
            { "GrLivArea": 2452, "SalePrice": 377426 },
            { "GrLivArea": 1097, "SalePrice": 214000 },
            { "GrLivArea": 1297, "SalePrice": 78000 },
            { "GrLivArea": 1057, "SalePrice": 119500 },
            { "GrLivArea": 1152, "SalePrice": 145000 },
            { "GrLivArea": 1324, "SalePrice": 153000 },
            { "GrLivArea": 1328, "SalePrice": 109000 },
            { "GrLivArea": 1358, "SalePrice": 82000 },
            { "GrLivArea": 2713, "SalePrice": 160000 },
            { "GrLivArea": 2259, "SalePrice": 170000 },
            { "GrLivArea": 896, "SalePrice": 144000 },
            { "GrLivArea": 1632, "SalePrice": 130250 },
            { "GrLivArea": 1547, "SalePrice": 141000 },
            { "GrLivArea": 1844, "SalePrice": 319900 },
            { "GrLivArea": 1855, "SalePrice": 239686 },
            { "GrLivArea": 894, "SalePrice": 154300 },
            { "GrLivArea": 1936, "SalePrice": 311872 },
            { "GrLivArea": 1236, "SalePrice": 167240 },
            { "GrLivArea": 1452, "SalePrice": 204750 },
            { "GrLivArea": 1968, "SalePrice": 200000 },
        ];

        // Add X axis
        var x = d3.scaleLinear()
            .domain([0, 4000])
            .range([0, width]);
        svg.append("g")
            .attr("transform", "translate(0," + height + ")")
            .call(d3.axisBottom(x));

        // Add Y axis
        var y = d3.scaleLinear()
            .domain([0, 500000])
            .range([height, 0]);
        svg.append("g")
            .call(d3.axisLeft(y));

        // Add dots
        svg.append('g')
            .selectAll("dot")
            .data(data)
            .enter()
            .append("circle")
            .attr("r", 3)
            .style("fill", "#69b3a2")
            .attr("cx", function () { return Math.random() * width; })
            .transition()
            .duration(3000)
            .attr("cx", function (d) { return x(d.GrLivArea); })
            .attr("cy", function (d) { return y(d.SalePrice); })
            .transition()
            .duration(1000)
            .attr("r", 4);
    }

    // --------------- index 2 up ---------------- //
    else if (direction === 'up' && index === 2) {
        // console.log("index 2 up");
    }
    // --------------- index 3 down ---------------- //
    else if (direction === 'down' && index === 3) {
        // console.log("index 3 down");
    }

    // --------------- index 3 up ---------------- //
    else if (direction === 'up' && index === 3) {
        // console.log("index 3 up");
    }
};

export { scrolly_events_sl_1_blg4 };