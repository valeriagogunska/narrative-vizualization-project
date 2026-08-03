let currentScene = 1;
let povertyData = [];
let countryData = []; // for latest data thing

const tooltip = d3.select("body")
    .append("div")
    .attr("class","tooltip")
    .style("opacity",0);

// coutry name mismatches list
const countryNameMap = {
    "United States of America": "United States",
    "Russia": "Russian Federation",
    "Dem. Rep. Congo": "Congo, Dem. Rep.",
    "Congo": "Congo, Rep.",
    "Vietnam": "Viet Nam",
    "South Korea": "Korea, Rep.",
    "North Korea": "Korea, Dem. People's Rep.",
    "Turkey": "Türkiye",
    "Czechia": "Czechia",
    "Dominican Rep.": "Dominican Republic",
    "Eq. Guinea": "Equatorial Guinea",
    "Gambia": "Gambia, The",
    "Somaliland": "Somalia",
    "S. Sudan": "South Sudan",
    "Solomon Is.": "Solomon Islands",
    "Central African Rep.": "Central African Republic",
    "Taiwan": "Taiwan, China",
    "Laos": "Lao PDR",
    "Iran": "Iran, Islamic Rep.",
    "Yemen": "Yemen, Rep.",
    "Palestine": "West Bank and Gaza",
    "eSwatini": "Eswatini"
};

d3.csv("data/poverty.csv").then(function(data) {

    data.forEach(function(d){
        d.monetary = +d["monetary (%)"].replace("%","");
        d.education = +d["educational attainment (%)"].replace("%","");
        d.enrollment = +d["educational enrollment (%)"].replace("%","");
        d.electricity = +d["electricity (%)"].replace("%","");
        d.sanitation = +d["sanitation (%)"].replace("%","");
        d.water = +d["drinking water (%)"].replace("%","");
        d.mpi = +d["MPI (%)"].replace("%","");
        d.year = +d.year;
    });

    povertyData = data;
    countryData = getLatestCountryData(data);
    // console.log("Latest country data:", countryData);
    updateScene();
});

function drawScene1(){

    const india = povertyData.find(d => d.economy === "India");
    const width = 1500;
    const height = 750;

    const margin = {
        top: 80,
        right: 100,
        bottom: 100,
        left: 250
    };

    const svg = d3
        .select("#scene-container")
        .append("svg")
        .attr("width", width)
        .attr("height", height);

    //  title
    svg.append("text")
        .attr("x", width/2)
        .attr("y", 40)
        .attr("text-anchor","middle")
        .style("font-size","24px")
        .text("Poverty Beyond Income: India (2022)");

    svg.append("text")
        .attr("x", width/2)
        .attr("y", 65)
        .attr("text-anchor", "middle")
        .style("font-size", "14px")
        .text("Different forms of deprivation reveal challenges beyond income alone.");

    let chartData = [

        {
            category:"Monetary",
            value: india.monetary
        },
        {
            category:"Educational Attainment",
            value: india.education
        },
        {
            category:"Educational Enrollment",
            value: india.enrollment
        },
        {
            category:"Electricity",
            value: india.electricity
        },
        {
            category:"Sanitation",
            value: india.sanitation
        },
        {
            category:"Drinking Water",
            value: india.water
        }
    ];

    const xScale = d3.scaleLinear()
    .domain([0, 35])
    .range([margin.left,width - margin.right]);
    const chartBottom = height - margin.bottom - 80;

    const yScale = d3.scaleBand()
        .domain(
            chartData.map(d => d.category)
        ).range([
            margin.top,
            chartBottom])
        .padding(0.5);

    // console.log("Chart data:", chartData);

    // svg.selectAll("rect")
    // .data(chartData)
    // .enter()
    // .append("rect")
    // .attr("x", margin.left)
    // .attr("y", d => yScale(d.category))
    // .attr("width", d => xScale(d.value) - margin.left)
    // .attr("height", yScale.bandwidth());

    const barColorScale = d3.scaleSequential()
    .domain([
        0,
        d3.max(chartData, d => d.value)
    ]).interpolator(d3.interpolateReds);

    svg.selectAll("rect")
        .data(chartData)
        .enter()
        .append("rect")
        .attr("x", margin.left)
        .attr("y", d => yScale(d.category))
        .attr("width", d => xScale(d.value) - margin.left)
        .attr("height", yScale.bandwidth())
        .attr("fill", d => barColorScale(d.value));

    svg.selectAll(".label")
    .data(chartData)
    .enter()
    .append("text")
    .attr("class","label")
    .attr("x", d => xScale(d.value) + 10)
    .attr("y", d => yScale(d.category) + yScale.bandwidth()/2)
    .attr("alignment-baseline","middle")
    .text(d => d.value + "%");

    const xAxis = d3.axisBottom(xScale)
        .ticks(7)
        .tickFormat(d => d + "%");

    const axisY = chartBottom;
    const annotationY = axisY + 60;

    svg.append("text")
        .attr("x", width / 2)
        .attr("y", axisY + 40)
        .attr("text-anchor", "middle")
        .style("font-size", "14px")
        .text("% of Population Experiencing Respective Deprivation");

    svg.append("g").attr("transform", `translate(0,${axisY})`).call(xAxis);
    const yAxis = d3.axisLeft(yScale);

    svg.append("g")
        .attr(
            "transform",
            `translate(${margin.left},0)`
        ).call(yAxis);

    // annotation stuff
    svg.append("rect")
        .attr("x", 200)
        .attr("y", annotationY)
        .attr("width", 900)
        .attr("height", 80)
        .attr("fill", "none")
        .attr("stroke", "black")
        .attr("rx", 10);

    svg.append("text")
        .attr("x", 230)
        .attr("y", annotationY + 25)
        .style("font-size", "14px")
        .style("font-weight", "bold")
        .text("Key Insight");

    svg.append("text")
        .attr("x", 230)
        .attr("y", annotationY + 50)
        .style("font-size", "13px")
        .text(" While India's monetary deprivation is relatively low at 5.3%, sanitation deprivation being at 29.9% significantly hightens overall poverty %.");

}

function getLatestCountryData(data){

    let countryMap = {};
    data.forEach(function(d){
        let country = d.economy;
        if(
            !countryMap[country] ||
            d.year > countryMap[country].year
        ){
            countryMap[country] = d;
        }

    });
    return Object.values(countryMap);
}

function drawScene2(){

    const width = 1500;
    const height = 750;

    const margin = {
    top: 120,
    right: 100,
    bottom: 120,
    left: 100};

    const svg = d3.select("#scene-container")
        .append("svg")
        .attr("width", width)
        .attr("height", height);

    svg.append("text")
        .attr("x", width / 2)
        .attr("y", 40)
        .attr("text-anchor", "middle")
        .style("font-size", "24px")
        .text("Multidimensional Poverty Around the World");

    svg.append("text")
        .attr("x", width / 2)
        .attr("y", 70)
        .attr("text-anchor", "middle")
        .style("font-size", "14px")
        .text("Multidimensional poverty varies significantly across countries and regions. Hover over any country for more details on MPI %. What regions are impacted the worst?");

    const projection = d3.geoMercator()
    .scale(130)
    .translate([
        width / 2,
        (height - margin.top - margin.bottom) / 2 + margin.top
    ]);

    const path = d3.geoPath().projection(projection);

    const mapGroup = svg.append("g").attr("transform", "translate(0,120)");

    const povertyLookup = {};
    countryData.forEach(d => {povertyLookup[d.economy] = d;});

    d3.json("data/world-map.json")
        .then(function(world){


            // console.log("World map loaded", world);

            const countries = topojson.feature(
                world,
                world.objects.countries
            );

        //debugging   
        console.log(countries.features.map(d => d.properties.name));
        console.log(countryData.map(d => d.economy));

        const colorScale = d3.scaleSequential().domain([0, d3.max(countryData, d => d.mpi)]).interpolator(d3.interpolateReds);

    mapGroup.selectAll("path")
        .data(
            countries.features.filter(
                d => d.properties.name !== "Antarctica"
            )
        )
        .enter()
        .append("path")
        .attr("d", path)
        .attr("stroke", "black")
        .attr("fill", d => {

        let countryName = d.properties.name;
        if(countryNameMap[countryName]){
            countryName = countryNameMap[countryName];
        }
        let country = povertyLookup[countryName];
        if(country){
            return colorScale(country.mpi);
        }
        return "lightgray";

    })
    .on("mouseenter", function(event, d){

        let countryName = d.properties.name;
        if(countryNameMap[countryName]){
            countryName = countryNameMap[countryName];
        }
        let country = povertyLookup[countryName];
        if(country){

            tooltip
                .style("opacity", 1)
                .html(`
                    <strong>${country.economy}</strong><br>
                    MPI: ${country.mpi}%<br>
                    Year: ${country.year}
                `)
                .style("left", event.pageX + 10 + "px")
                .style("top", event.pageY - 20 + "px");

        }
        d3.select(this)
            .attr("stroke-width", 3);

    })

    .on("mouseleave", function(){
        tooltip
            .style("opacity", 0);
        d3.select(this)
            .attr("stroke-width", 1);
    });
     
        const legend = svg.append("g").attr("transform", `translate(100,650)`);
        const legendScale = d3.scaleLinear()
            .domain([
                0,
                d3.max(countryData, d => d.mpi)
            ])
            .range([0, 200]);

        const legendAxis = d3.axisBottom(legendScale)
            .ticks(5)
            .tickFormat(d => d + "%");

        // drawing gradient

        const defs = svg.append("defs");
        const gradient = defs.append("linearGradient")
            .attr("id", "mpi-gradient");

        gradient.append("stop")
            .attr("offset", "0%")
            .attr("stop-color", "#fee5d9");

        gradient.append("stop")
            .attr("offset", "100%")
            .attr("stop-color", "#a50f15");
        legend.append("rect")
            .attr("width", 200)
            .attr("height", 15)
            .style("fill", "url(#mpi-gradient)");

        legend.append("g")
            .attr("transform", "translate(0,15)")
            .call(legendAxis);


        legend.append("text")
            .attr("y",-10)
            .style("font-size","13px")
            .text("Multidimensional Poverty Index (%)");

    });

}

function drawScene3(){

    const width = 1500;
    const height = 750;

    const svg = d3.select("#scene-container")
        .append("svg")
        .attr("width", width)
        .attr("height", height);

    svg.append("text")
        .attr("x", width/2)
        .attr("y",40)
        .attr("text-anchor","middle")
        .style("font-size","24px")
        .text("Countries Experience Different Forms of Poverty");

    svg.append("text")
        .attr("x", width/2)
        .attr("y",70)
        .attr("text-anchor","middle")
        .style("font-size","14px")
        .text("Countries with similar poverty levels can experience different forms of deprivation. Hover over each coutry to explore how they compare.");

    const margin = {
    top:120,
    right:300,
    bottom:120,
    left:120};

    const xScale = d3.scaleLinear()
        .domain([
            0,
            d3.max(countryData, d => d.education)
        ]).range([
            margin.left,
            width - margin.right]);


    const yScale = d3.scaleLinear()
        .domain([
            0,
            d3.max(countryData, d => d.sanitation)
        ]).range([
            height - margin.bottom,
            margin.top]);

    const sizeScale = d3.scaleSqrt()
        .domain([
            0,
            d3.max(countryData, d => d.mpi)
        ]).range([
            5,
            25]);

    svg.append("g")
        .attr(
            "transform",
            `translate(0,${height-margin.bottom})`
        ).call(
            d3.axisBottom(xScale)
                .tickFormat(d => d+"%"));

    svg.append("g")
        .attr(
            "transform",
            `translate(${margin.left},0)`
        )
        .call(
            d3.axisLeft(yScale)
                .tickFormat(d => d+"%")
        );

    // hte axis lables
    svg.append("text")
    .attr("x", width/2)
    .attr("y", height-40)
    .attr("text-anchor","middle")
    .text("Educational Attainment Deprivation (%)");

    svg.append("text")
    .attr("transform","rotate(-90)")
    .attr("x",-height/2)
    .attr("y",40)
    .attr("text-anchor","middle")
    .text("Sanitation Deprivation (%)");

    svg.selectAll("circle")
    .data(countryData)
    .enter()
    .append("circle")
    .attr("cx", d => xScale(d.education))
    .attr("cy", d => yScale(d.sanitation))
    .attr("r", d => sizeScale(d.mpi))
    .attr("fill","#a50f15")
    .attr("opacity",0.7)
    .on("mouseenter", function(event,d){

        tooltip
            .style("opacity",1)
            .html(`
                <strong>${d.economy}</strong><br><br>

                MPI: ${d.mpi}%<br>
                Monetary: ${d.monetary}%<br>
                Education: ${d.education}%<br>
                Enrollment: ${d.enrollment}%<br>
                Electricity: ${d.electricity}%<br>
                Sanitation: ${d.sanitation}%<br>
                Water: ${d.water}%
            `)
            .style("left", event.pageX + 15 + "px")
            .style("top", event.pageY - 20 + "px");

        d3.select(this)
            .attr("stroke","black")
            .attr("stroke-width",2);

    })

    .on("mouseleave", function(){

        tooltip
            .style("opacity",0);
        d3.select(this)
            .attr("stroke","none");
    });

    const legend = svg.append("g")
        .attr("transform", `translate(${width-250},${height/2})`);

    legend.append("text")
    .attr("x",0)
    .attr("y",-80)
    .style("font-size","13px")
    .style("font-weight","bold")
    .text("Circle size represents MPI (%)");

    svg.append("text")
    .attr("x",width/2)
    .attr("y",height-20)
    .attr("text-anchor","middle")
    .style("font-size","14px")
    .style("font-weight","bold")
    .text("Poverty is not defined by income alone, but by the combination of challenges communities face.");

}

function updateScene(){

    d3.select("#scene-container").html("");
    if(currentScene === 1){
        drawScene1();
    }
    else if(currentScene === 2){
        drawScene2();
    }
        else if(currentScene === 3){
        drawScene3();
    }

    d3.select("#next-button")
    .text(
        currentScene === 3
        ? "Restart Story"
        : "Next →"
    );

}

d3.select("#next-button")
    .on("click", function(){
        if(currentScene === 3){
            currentScene = 1;
        }
        else{
            currentScene++;
        }
        updateScene();
    });
