const chart = document.getElementById("chart");

const width = 900;
const height = 600;
const marginTop = 80;
const marginRight = 25;
const marginBottom = 40;
const marginLeft = 50;

const dataset = d3.json(
    "https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/cyclist-data.json"
).then(data => {
    const dataset = data;

    const color = d => d.Doping ? "red" : "purple";

    const xScale = d3
        .scaleLinear()
        .domain(d3.extent(dataset, d => d.Year))
        .range([marginLeft, width - marginRight]);

    const yScale = d3
        .scaleLinear()
        .domain(d3.extent(dataset, d => new Date(0, 0, 0, 0, Math.floor(d.Seconds / 60), d.Seconds % 60)))
        .range([height - marginBottom, marginTop]);

    const svg = d3
        .select("#chart")
        .append("svg")
        .attr("width", width)
        .attr("height", height);

    svg
        .selectAll("circle.dot")
        .data(dataset)
        .enter()
        .append("circle")
        .attr("class", "dot")
        .attr("cx", d => xScale(d.Year))
        .attr("cy", d => yScale(new Date(0, 0, 0, 0, Math.floor(d.Seconds / 60), d.Seconds % 60)))
        .attr("r", 5)
        .attr("fill", d => color(d))
        .attr("data-xvalue", d => d.Year)
        .attr("data-yvalue", d => new Date(0, 0, 0, 0, Math.floor(d.Seconds / 60), d.Seconds % 60))
        .append("title")
        .text(d => `${d.Name} (${d.Year})\n${d.Nationality}\nTime: ${Math.floor(d.Seconds / 60)}:${String(d.Seconds % 60).padStart(2, "0")}\nDoping: ${d.Doping || "None"}`);

    const xAxis = d3.axisBottom(xScale).tickFormat(d3.format("d"));
    const yAxis = d3.axisLeft(yScale).tickFormat(d3.timeFormat("%M:%S"));

    svg
        .append("g")
        .attr("transform", `translate(0,${height - marginBottom})`)
        .attr("id", "x-axis")
        .call(xAxis);

    svg
        .append("text")
        .attr("class", "axis-label")
        .attr("x", width / 2)
        .attr("y", height - 5)
        .style("font-size", "15px")
        .attr("text-anchor", "middle")
        .text("Year");

    svg
        .append("g")
        .attr("transform", `translate(${marginLeft},0)`)
        .attr("id", "y-axis")
        .call(yAxis);

    svg
        .append("text")
        .attr("class", "axis-label")
        .attr("x", -height / 2)
        .attr("y", 10)
        .style("font-size", "15px")
        .attr("transform", "rotate(-90)")
        .attr("text-anchor", "middle")
        .text("Time (mm:ss)");

    const legend = svg
        .append("g")
        .attr("id", "legend")
        .attr("transform", `translate(${width - 200}, ${marginTop})`);

    const legendData = [
        { color: "red", text: "Doping Allegations" },
        { color: "purple", text: "No Allegations" },
    ];

    legend
        .selectAll("rect")
        .data(legendData)
        .enter()
        .append("rect")
        .attr("x", 0)
        .attr("y", (d, i) => i * 25)
        .attr("width", 18)
        .attr("height", 18)
        .attr("fill", d => d.color);

    legend
        .selectAll("text")
        .data(legendData)
        .enter()
        .append("text")
        .attr("x", 25)
        .attr("y", (d, i) => i * 25 + 13)
        .style("font-size", "15px")
        .text(d => d.text);

    const tooltip = d3.select("body")
        .append("div")
        .style("position", "absolute")
        .style("visibility", "hidden")
        .attr("id", "tooltip")
        .style("background-color", "black")
        .style("padding", "5px 10px")
        .style("border-radius", "5px")
        .style("color", "white")
        .style("font-size", "12px")
        .style("box-shadow", "rgba(14, 30, 37, 0.12) 0px 2px 4px 0px, rgba(14, 30, 37, 0.32) 0px 2px 16px 0px;");

    d3.selectAll("circle.dot")
        .on("mouseover", function(event, d) {
            const timeStr = `${Math.floor(d.Seconds / 60)}:${String(d.Seconds % 60).padStart(2, "0")}`;

            tooltip.style("visibility", "visible")
                .attr("data-year", d.Year)
                .html(`${d.Name}(${d.Nationality})<br/>Year: ${d.Year}, Time: ${timeStr}<br/>${d.Doping ? d.Doping : "No doping allegations"}`)
                .attr("id", "tooltip");
        })
        .on("mousemove", function(event) {
            tooltip.style("top", (event.pageY - 40) + "px")
                .style("left", (event.pageX + 10) + "px");
        })
        .on("mouseout", function() {
            tooltip.style("visibility", "hidden");
        });
})