import React from 'react';
import * as d3 from 'd3';
import { data } from 'autoprefixer';

// Closure to encapsulate data_init and data_lines
function initDataLines() {
    let data_init = [];
    let data_lines = [];
    let initialized = false;

    return function () {
        if (!initialized) {
            var circles = d3.select("#traj").selectAll("circle");
            circles.each(function () {
                data_init.push({
                    cx: d3.select(this).attr("cx"),
                    cy: d3.select(this).attr("cy")
                });
            });

            let lines = d3.select("#traj").selectAll("line");
            lines.each(function () {
                data_lines.push({
                    x1: d3.select(this).attr("x1"),
                    y1: d3.select(this).attr("y1"),
                    x2: d3.select(this).attr("x2"),
                    y2: d3.select(this).attr("y2")
                });
            });

            initialized = true; // Ensure initialization happens only once
        }
        return { data_init, data_lines };
    };
}


// Assuming response, main, fill_color, stroke_width, data_init, and data_lines are passed as parameters
const scrolly_events_sc_1_blg4 = (index, direction, selector) => {

    let element = document.querySelector('#figure_overlay');
    let width_figure = element.clientWidth;
    let height_figure = element.clientHeight;


    // default view
    if (index === 0 && direction === 'initial') {

        //  check if the svg element exists
        if (d3.select(selector).select("svg").empty()) {
            // console.log("svg does not exist");



            // Proceed to create the SVG with these dimensions
            let svg = d3.select(selector).append('svg')
                .attr('width', width_figure) // Set dynamic or fallback width
                .attr('height', height_figure) // Set dynamic or fallback height
                .attr('viewBox', '0 0 7329 3000')
                .attr('fill', 'none')
                .attr('id', 'traj')
                .attr('xmlns', 'http://www.w3.org/2000/svg');

            // Create the filter
            const filter = svg.append('defs')
                .append('filter')
                .attr('id', 'filter0_d_112_328')
                .attr('x', '0')
                .attr('y', '0')
                .attr('width', '7329')
                .attr('height', '3178')
                .attr('filterUnits', 'userSpaceOnUse')
                .attr('color-interpolation-filters', 'sRGB');

            filter.append('feFlood')
                .attr('flood-opacity', '0')
                .attr('result', 'BackgroundImageFix');

            filter.append('feColorMatrix')
                .attr('in', 'SourceAlpha')
                .attr('type', 'matrix')
                .attr('values', '0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0')
                .attr('result', 'hardAlpha');

            filter.append('feOffset')
                .attr('dy', '4');

            filter.append('feGaussianBlur')
                .attr('stdDeviation', '2');

            filter.append('feComposite')
                .attr('in2', 'hardAlpha')
                .attr('operator', 'out');

            filter.append('feColorMatrix')
                .attr('type', 'matrix')
                .attr('values', '0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0');

            filter.append('feBlend')
                .attr('mode', 'normal')
                .attr('in2', 'BackgroundImageFix')
                .attr('result', 'effect1_dropShadow_112_328');

            filter.append('feBlend')
                .attr('mode', 'normal')
                .attr('in', 'SourceGraphic')
                .attr('in2', 'effect1_dropShadow_112_328')
                .attr('result', 'shape');

            // Create the linear gradient
            const linearGradient = svg.append('defs')
                .append('linearGradient')
                .attr('id', 'paint0_linear_112_328')
                .attr('x1', '4099.81')
                .attr('y1', '-5.84424e-05')
                .attr('x2', '4081.4')
                .attr('y2', '3169.94')
                .attr('gradientUnits', 'userSpaceOnUse');

            linearGradient.append('stop')
                .attr('stop-color', 'white')
                .attr('stop-opacity', '0.67');

            linearGradient.append('stop')
                .attr('offset', '0.414995')
                .attr('stop-color', '#C7F8E5')
                .attr('stop-opacity', '0.746161');

            linearGradient.append('stop')
                .attr('offset', '0.655')
                .attr('stop-color', '#ACEFD5')
                .attr('stop-opacity', '0.77395');

            linearGradient.append('stop')
                .attr('offset', '0.997686')
                .attr('stop-color', 'white')
                .attr('stop-opacity', '0.83173');

            // Create the group element and apply the filter
            const group = svg.append('g')
                .attr('filter', 'url(#filter0_d_112_328)');

            // Add the rectangle to the group
            group.append('rect')
                .attr('x', '4')
                .attr('width', '100%')
                .attr('height', '6400')
                .attr('fill', 'url(#paint0_linear_112_328)');

            // Function to add lines to the group
            const addLine = (x1, y1, x2, y2) => {
                group.append('line')
                    .attr('x1', x1)
                    .attr('y1', y1)
                    .attr('x2', x2)
                    .attr('y2', y2)
                    .attr('stroke', '#0ACF83')
                    .attr('stroke-width', '7');
            };

            // Add lines
            addLine('636.943', '950.089', '1012.94', '1201.09');
            addLine('863.701', '1608.83', '1007.7', '1202.83');
            addLine('867.89', '1606.61', '1434.89', '1755.61');
            addLine('1889.92', '1463.93', '1435.92', '1761.93');
            addLine('1891.39', '1460.14', '2004.39', '1907.14');
            addLine('2336.27', '1781.26', '2002.27', '1911.26');
            addLine('2910.5', '1508.16', '2336.5', '1781.16');
            addLine('3008.3', '1237.18', '2912.3', '1506.18');
            addLine('3234.52', '1002.43', '3007.52', '1238.43');
            addLine('3234.46', '999.486', '3309.46', '1504.49');
            addLine('3663.98', '1761.86', '3303.98', '1507.86');
            addLine('3896.27', '2032.82', '4146.27', '1719.82');
            addLine('4850.63', '1426.91', '5331.63', '1680.91');
            addLine('5608.66', '1939.6', '5327.66', '1686.6');
            addLine('5837.52', '1896.46', '5611.52', '1930.46');
            addLine('5953.2', '1637.41', '5840.2', '1894.41');
            addLine('6066.2', '1380.41', '5953.2', '1637.41');
            addLine('6179.2', '1123.41', '6066.2', '1380.41');
            addLine('6514.24', '1199.42', '6175.24', '1124.42');
            addLine('4399.16', '1405.5', '4849.16', '1426.5');
            addLine('4146.27', '1719.82', '4396.27', '1406.82');
            addLine('3668.67', '1756.74', '3901.67', '2032.74');

            // Repeat for other lines as needed...

            // Function to add circles to the group
            const addCircle = (cx, cy) => {
                group.append('circle')
                    .attr('cx', cx)
                    .attr('cy', cy)
                    .attr('r', '74')
                    .attr('fill', '#0ACF83')
                    .attr('stroke', 'black');
            };

            // Add circles

            // Coordinates for circles
            const circleCoordinates = [
                { cx: '635.5', cy: '952.5' },
                { cx: '1016.5', cy: '1203.5' },
                { cx: '867.5', cy: '1609.5' },
                { cx: '1434.5', cy: '1758.5' },
                { cx: '1888.5', cy: '1460.5' },
                { cx: '2001.5', cy: '1907.5' },
                { cx: '2335.5', cy: '1777.5' },
                { cx: '2908.5', cy: '1504.5' },
                { cx: '3004.5', cy: '1235.5' },
                { cx: '3231.5', cy: '999.5' },
                { cx: '3305.5', cy: '1504.5' },
                { cx: '3665.5', cy: '1758.5' },
                { cx: '3898.5', cy: '2034.5' },
                { cx: '4148.5', cy: '1721.5' },
                { cx: '4398.5', cy: '1408.5' },
                { cx: '4848.5', cy: '1429.5' },
                { cx: '5329.5', cy: '1683.5' },
                { cx: '5610.5', cy: '1926.5' },
                { cx: '5836.5', cy: '1892.5' },
                { cx: '5949.5', cy: '1635.5' },
                { cx: '6062.5', cy: '1378.5' },
                { cx: '6175.5', cy: '1121.5' },
                { cx: '6514.5', cy: '1195.5' }
            ];

            // Use map to iterate and add circles
            circleCoordinates.map(coord => addCircle(coord.cx, coord.cy));



            // get initial fill color of any circle and store it in a global variable
            var fill_color = d3.select("#traj").selectAll("circle").style("fill");
            // get stroke width of any circle and store it in a global variable
            var stroke_width = d3.select("#traj").selectAll("circle").style("stroke-width");

        } else {


            // console.log("svg exists");
        }


    };

    // intialize function scope variables
    let svg = d3.select(selector).select("svg");


    var circles = d3.select("#traj").selectAll("circle");

    const getData = initDataLines();

    const { data_init, data_lines } = getData();

    // console.log(data_init);

    // --------------- index 0 down ---------------- //
    if (direction === 'down' && index === 0) {

        svg.selectAll("circle")
            .style("fill", "#035C67")
            .style("stroke", "black")
            .style("stroke-width", 4)
            .style("stroke-opacity", 0.5);

        var med_path = "M0 32C0 14.3 14.3 0 32 0H352c17.7 0 32 14.3 32 32V64c0 17.7-14.3 32-32 32H32C14.3 96 0 81.7 0 64V32zm32 96H352V448c0 35.3-28.7 64-64 64H96c-35.3 0-64-28.7-64-64V128zM160 240v48H112c-8.8 0-16 7.2-16 16v32c0 8.8 7.2 16 16 16h48v48c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V352h48c8.8 0 16-7.2 16-16V304c0-8.8-7.2-16-16-16H224V240c0-8.8-7.2-16-16-16H176c-8.8 0-16 7.2-16 16z";

        var circles = d3.select("#traj").selectAll("circle");
        let data = [];
        circles.each(function () {
            data.push({
                cx: d3.select(this).attr("cx"),
                cy: d3.select(this).attr("cy")
            });
        });

        for (let i = 0; i < data.length; i++) {
            d3.select("#traj")
                .append("path")
                .attr("class", "med-path")
                .attr("d", med_path)
                .attr("fill", d3.rgb(Math.random() * 255, Math.random() * 255, Math.random() * 255))
                .attr("opacity", 0.15)
                .attr("stroke", "black")
                .attr("stroke-width", 4)
                .attr("stroke-opacity", 0.5)
                .attr("transform", `translate(${data[i].cx - 200},${data[i].cy})`)
        }
    }

    // --------------- index 0 up ---------------- //
    else if (direction === 'up' && index === 0) {
        // let svg = d3.select(selector).select("svg");

        svg.select("svg").selectAll("circle")
            // d3.selectAll("#traj").selectAll("circle")
            .style("fill", fill_color)
            .style("stroke", "black")
            .style("stroke-width", stroke_width);
    }

    // --------------- index 1 down ---------------- //
    if (direction === 'down' && index === 1) {
        circles = svg.selectAll("circle");


        let data = [];
        circles.each(function () {
            data.push({
                cx: d3.select(this).attr("cx"),
                cy: d3.select(this).attr("cy")
            });
        });

        // transform all 'med-path' to cy 900 keep cx the same
        svg.selectAll(".med-path")
            .transition()
            .duration(2000)
            .attr("transform", function (d, i) {
                return `translate(${data[i].cx - 200},900)`;
            });


        svg.selectAll("circle")
            .transition()
            .duration(2000)
            .attr("cy", 900);


        // transition all lines to cy 900 and keep cx the same
        svg.selectAll("line")
            .transition()
            .duration(2000)
            .attr("y1", function (d, i) {
                return 900;
            })
            .attr("y2", function (d, i) {
                return 900;
            });
    }

    // --------------- index 1 up ---------------- //
    else if (direction === 'up' && index === 1) {

        // console.log(data_init);
        // transition circles back to data_init positions
        svg.selectAll("circle")
            .transition()
            .duration(2000)
            .attr("cx", function (d, i) {
                return data_init[i].cx;
            })
            .attr("cy", function (d, i) {
                return data_init[i].cy;
            });

        // transition lines back to data_lines positions
        svg.selectAll("line")
            .transition()
            .duration(2000)
            .attr("x1", function (d, i) {
                return data_lines[i].x1;
            })
            .attr("y1", function (d, i) {
                return data_lines[i].y1;
            })
            .attr("x2", function (d, i) {
                return data_lines[i].x2;
            })
            .attr("y2", function (d, i) {
                return data_lines[i].y2;
            });

        // remove med-paths
        svg.selectAll(".med-path").remove();
    }

    // --------------- index 2 down ---------------- //
    if (direction === 'down' && index === 2) {
        svg.selectAll("line")
            .style("stroke-width", 15);
    }

    // --------------- index 2 up ---------------- //
    else if (direction === 'up' && index === 2) {
        svg.selectAll("line").style("stroke-width", 7);
    }

    // --------------- index 3 down ---------------- //
    if (direction === 'down' && index === 3) {
        let circles = svg.selectAll("circle");
        // get cx and cy of each circle
        let data = [];
        circles.each(function () {
            data.push({
                cx: d3.select(this).attr("cx"),
                cy: d3.select(this).attr("cy")
            });
        });

        // highlight the last circle with a blue color and first circle with a red color
        svg.selectAll("circle")
            .style("fill", function (d, i) {
                if (i === 0) {
                    return "red";
                } else if (i === data.length - 1) {
                    return "blue";
                } else {
                    return "#035C67";
                }
            });
    }

    // --------------- index 3 up ---------------- //
    else if (direction === 'up' && index === 3) {
        svg.selectAll("circle")
            .style("fill", "#035C67")
            .style("stroke", "black")
            .style("stroke-width", 1);
    }
};

export { scrolly_events_sc_1_blg4 };