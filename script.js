"use strict";

document.addEventListener("DOMContentLoaded", function () {

    console.log("Travel Hub Loaded Successfully");

  
    alert("🌍 Welcome to Travel Hub!");

    
    const today = new Date();
    console.log("Today's Date : " + today.toLocaleDateString());

    
    const destinations = [
        "Taj Mahal",
        "Kerala",
        "Goa",
        "Ladakh",
        "Jaipur",
        "Rishikesh",
        "Ooty",
        "Coorg",
        "Darjeeling",
        "Varanasi"
    ];

    console.log("Total Places : " + destinations.length);

    
    for (let i = 0; i < destinations.length; i++) {
        console.log(destinations[i]);
    }

    const featureCards = document.querySelectorAll(".feature-card");

    featureCards.forEach(function(card){

        
        card.addEventListener("mouseover", function(){

            card.style.backgroundColor="#d9f7fa";
        });

   
        card.addEventListener("mouseout", function(){

            card.style.backgroundColor="white";
        });
t
        card.addEventListener("click", function(){

            const title=this.querySelector("h3").textContent;

            alert("Opening : "+title);

            console.log(title);

        });

    });


    const placeCards=document.querySelectorAll(".place-card");

    placeCards.forEach(function(card){

        card.addEventListener("click",function(){

            const place=this.querySelector(".place-title").textContent;

            alert("You selected : "+place);

        });

    });

 
    function randomDestination(){

        const randomIndex=Math.floor(Math.random()*destinations.length);

        alert("🎉 Random Suggestion : "+destinations[randomIndex]);

    }

    const btn=document.createElement("button");

    btn.textContent="🎲 Suggest Random Place";

    btn.style.padding="12px";
    btn.style.margin="20px";
    btn.style.background="#005f73";
    btn.style.color="white";
    btn.style.border="none";
    btn.style.cursor="pointer";

    btn.addEventListener("click",randomDestination);

    document.querySelector(".container").appendChild(btn);


    console.log(
        "Screen Width : "+screen.width+
        " Height : "+screen.height
    );

    

    try{

        let number=parseInt("100");

        console.log(number);

    }

    catch(error){

        console.log(error);

    }

    finally{

        console.log("Program Executed Successfully");

    }

});