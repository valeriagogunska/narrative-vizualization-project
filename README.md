# narrative-vizualization-project

By Valeria Gogunska for CS 416.

Data used for this project: https://datacatalog.worldbank.org/search/dataset/0037589/world-banks-multidimensional-poverty-measure

Below are the essay answers for further clarity on the project. 


Messaging. What is the message you are trying to communicate with the narrative visualization?


While we often think of poverty as a lack in monetary terms, I wanted to use this narrative visualization to show a more complete picture of poverty and all the different multi-faceted ways that it presents itself in society, both by types of dimensions, regions, and how evaluating a country simply based on their poverty ranking in comparison to other countries is not an accurate representation. I wanted to show how very commonly, countries may seem less impoverished than others on the outside, but their struggles may just be different and to a different extent. Overall, I wanted to tackle the understanding of poetry from a couple different lenses, and display that it isn’t a very simple idea to define. 
Narrative Structure. 


Which structure was your narrative visualization designed to follow (martini glass, interactive slide show or drop-down story)?  My visualization followed martini glass structure. 


How does your narrative visualization follow that structure? My visualization follows author driven content first and then reader driven content. At the beginning, users are added to a structured navigation sequence that I’ve designed for them to follow using “next buttons”. My first scene I highlight a specific example I wanted to draw attention to to deliver my main point about the visualization that although India looks like it may have low poverty because monetarily it has a low deprivation percentage in that category, I shed light that there are other dimensions through which we can look through poverty and uncover other ways that a country may be impoverished with. The user is then forced to click the “next” button to the next scene, which then explores poverty on a regional basis. I ask a question about what the user can notice based on the regional depiction of MPI %, to make them notice that different continents are affected differently by poverty. After the click the last “Next’, users are free to explore this information to their hearts content. They can look at any country and understand it’s deprivation stats, and compare it to other countries completely freely to see how they compare. I highlight at the end that poverty is not as simple as it appears to be. 


Visual Structure. What visual structure is used for each scene? How does it ensure the viewer can understand the data and navigate the scene? How does it highlight to urge the viewer to focus on the important parts of the data in each scene? How does it help the viewer transition to other scenes, to understand how the data connects to the data in other scenes?


Scene 1: Bar Chart
 The bar chart provides a simple comparison of India’s different poverty dimensions. The aligned bars and labels make it easy to compare levels of deprivation, while the red color scale highlights higher deprivation areas. The key insight annotation directs the user’s attention to the fact that the the difference between monetary poverty and other forms of deprivation can affect the overall MPI of a country, but that it can also affect a country’s perception based on which deprivations that are more obvious are higher. This established the connection to the global patterns explored later.

 
Scene 2: Choropleth Map
 The world map allows viewers to identify geographic patterns in multidimensional poverty. The red gradient emphasizes countries with higher MPI values, while the hover tooltip I added provided additional details without overwhelming the view. This expands the story from one country to a global perspective and prepares viewers to explore individual country differences in my next scenes. I also prompted the question of “What regions are impacted the worst?” so that it is clear that poverty is absolutely a problem with equality, and that there is an obvious geographical and historical tie to this issue, and it isn’t just monetary. 

 
Scene 3: Scatterplot
 The scatterplot shows how countries differ across poverty dimensions by comparing education and sanitation deprivation, with circle size representing MPI. The tooltip allows detailed exploration of individual countries. This final scene connects back to earlier scenes by showing that poverty is multidimensional and that countries can experience different combinations of challenges. Often the countries with the largest sum combination of difficulties/deprivations end up having an exponentially worse MPI% outcome because all of these things are correlated. It also displays that all these deprivations are not direct correlations, but that often if one thing like education is missing from a country, it is likely that that is combination with other issues, like sanitation, in the example I provided. But users are then free to explore all the countries and their other deprivation variables from the dataset, and they are able to re-explore the narrative story with the “return to the beginning” button. 

 
Scenes. What are the scenes of your narrative visualization?  How are the scenes ordered, and why.


The narrative visualization contains three scenes ordered from specific to broad exploration:
Poverty Beyond Income: India (2022) — Introduces the concept of multidimensional poverty through a single country example, showing that income alone does not capture all forms of deprivation, and that economic success alone is not the only thing that can define what poverty is. I want to immediately capture the viewer’s attention and disprove the assumption that poverty is a monetary measure only.


Multidimensional Poverty Around the World — Expands the view globally using a map to show how poverty levels vary across countries. This allows users a little bit more view into how this issue prevails on the world scale, and they are able to visually see via colors which areas are impacted most severely my multivariate poverty. I added this scene as the second scene to further expand the idea that poverty has many affects, including a geographical correlation, but don’t provide too much other data from the data set like the other metrics of other deprivations because i want to lead them and to let them digest this information in this order.


Countries Experience Different Forms of Poverty — Allows deeper exploration of individual country poverty profiles by comparing deprivation dimensions.This is the actual view that users can now get the full picture of poverty, and explore all the data. They are able to comparatively look at countries to see how their various metrics are different from each other, in the form of a comparison between two very different forms of deprivation: education and sanitation. This allows then full un-interrupted self exploration of the topic. 


Annotations. What template was followed for the annotations, and why that template? How are the annotations used to support the messaging? Do the annotations change within a single scene, and if so, how and why?


Annotations follow an explanatory annotation template, using short text labels, key insights, and tooltips to guide interpretation. I chose this template because it highlights important patterns without overwhelming the viewer. This allows them to understand the key understandings i want them to know while also being able to focus on the visualizations and see it for themselves.
Annotations help my messaging by directing attention to the main takeaway of each scene, such as the gap between monetary and multidimensional poverty, global MPI patterns, and differences between country poverty profiles. Annotations do not dynamically change within scenes, but interactive tooltips provide additional details when users explore specific countries. So the only change was from a key takeaways annotation to one where it is a hover tool tip, because i want to go from something really strictly guided to something that helps the user as they gain more agency in my visualization.


Parameters. What are the parameters of the narrative visualization? What are the states of the narrative visualization? How are the parameters used to define the state and each scene?


The main parameters are current scene, country data values, MPI values, and poverty dimension metrics (education, sanitation, monetary poverty, etc.). The visualization states are defined by the active scene (current_scene), which determines which view is displayed. Each scene uses different parameters to define its state: Scene 1 filters data for India, Scene 2 maps countries and their color severity using MPI values, and Scene 3 plots countries based on education and sanitation deprivation with MPI controlling circle size. I made all of these parameters so that each user can comfortably understand and navigate each visualization based on the need and amount of agency I give them at each stage.


Triggers. What are the triggers that connect user actions to changes of state in the narrative visualization? What affordances are provided to the user to communicate to them what options are available to them in the narrative visualization?


The main trigger is the Next/Restart button for moving between scenes and hover interactions for exploring country-level details. Affordances include visible navigation controls, hoverable map regions, scatterplot points, tooltips, and legends that communicate available interactions and help users understand how to explore the visualization. I wanted to give then just enough information to be able to navigate while also not crowding the entire screen with information on how to use it. I feel my visualization is simple enough. 
