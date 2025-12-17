const planetContent = document.getElementById("data");
const planetlink = document.getElementById("source");
const picture = document.getElementById("pic");
const image1 = document.getElementById("image");
const overview = document.getElementById("overview");
const structure = document.getElementById("structure");
const geology = document.getElementById("geology");
overview.style.backgroundColor = backColor;
overview.addEventListener("click",()=>{
    planetContent.innerText = currentData.overview.content;
    planetlink.href = currentData.overview.source;
    picture.src="images/"+currentData.images.planet;
    overview.style.backgroundColor = backColor;
    structure.style.backgroundColor = "transparent";
    geology.style.backgroundColor = "transparent";
    image1.style.display = "none";
})
structure.addEventListener("click",()=>{
    planetContent.innerText = currentData.structure.content;
    planetlink.href= currentData.structure.source;
    picture.src="images/"+currentData.images.internal;
    overview.style.backgroundColor = "transparent";
    structure.style.backgroundColor = backColor;
    geology.style.backgroundColor = "transparent";
    image1.style.display = "none";
})
geology.addEventListener("click",()=>{
    planetContent.innerText = currentData.geology.content;
    planetlink.href= currentData.geology.source;
    picture.src= "images/"+currentData.images.planet;
    image1.innerHTML= `<img src=images/${currentData.images.geology}>`;
    image1.style.display = "block";
    image1.style.position = "absolute";
    overview.style.backgroundColor = "transparent";
    structure.style.backgroundColor = "transparent";
    geology.style.backgroundColor = backColor;
})