const width = 900;
const height = 500;

const svg = d3
    .select("#scene-container")
    .append("svg")
    .attr("width", width)
    .attr("height", height);

svg.append("text")
    .attr("x", width/2)
    .attr("y", height/2)
    .attr("text-anchor","middle")
    .style("font-size","28px")
    .text("Testing live server extension ");