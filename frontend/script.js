// ===============================
// DARK MODE
// ===============================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        themeBtn.innerHTML="☀ Light Mode";

    }

    else{

        themeBtn.innerHTML="🌙 Dark Mode";

    }

});


// ===============================
// EVENT DATA
// ===============================

const eventData={

technical:{

TechNova:{

description:"Present innovative technology ideas and solve real-world problems.",

eligibility:"All Degree Students",

duration:"15 Minutes",

prize:"₹10,000",

venue:"Seminar Hall"

},

CodeQuest:{

description:"Competitive coding contest using Java, Python or C++.",

eligibility:"All Degree Students",

duration:"2 Hours",

prize:"₹15,000",

venue:"Computer Lab"

},

ProjectExpo:{

description:"Showcase innovative software and hardware projects.",

eligibility:"Final Year Students",

duration:"Whole Day",

prize:"₹20,000",

venue:"Main Block"

},

HackSphere:{

description:"24-hour team hackathon.",

eligibility:"Teams Only",

duration:"24 Hours",

prize:"₹30,000",

venue:"Innovation Center"

},

TechQuiz:{

description:"Technical quiz on programming and technology.",

eligibility:"All Students",

duration:"1 Hour",

prize:"₹5,000",

venue:"Auditorium"

}

},

cultural:{

Photography:{

description:"Capture creative moments based on the theme.",

eligibility:"All Students",

duration:"3 Hours",

prize:"₹5,000",

venue:"Campus"

},

"Essay Writing":{

description:"Write an essay on the given topic.",

eligibility:"All Students",

duration:"1 Hour",

prize:"₹3,000",

venue:"Room 102"

},

"Short Film Contest":{

description:"Create a short film with social impact.",

eligibility:"Individual / Team",

duration:"5 Minutes",

prize:"₹15,000",

venue:"Mini Theatre"

},

Elocution:{

description:"Deliver an inspiring speech confidently.",

eligibility:"All Students",

duration:"5 Minutes",

prize:"₹4,000",

venue:"Seminar Hall"

},

"Poster Making":{

description:"Design an attractive poster.",

eligibility:"All Students",

duration:"2 Hours",

prize:"₹3,000",

venue:"Drawing Hall"

}

}

};
// ===============================
// CATEGORY & EVENT DROPDOWN
// ===============================

const category=document.getElementById("category");
const event=document.getElementById("event");

category.addEventListener("change",()=>{

    event.innerHTML='<option value="">Select Event</option>';

    if(category.value==="") return;

    const events=Object.keys(eventData[category.value]);

    events.forEach(item=>{

        const option=document.createElement("option");

        option.value=item;

        option.textContent=item;

        event.appendChild(option);

    });

});

// ===============================
// EVENT DETAILS
// ===============================

const eventName=document.getElementById("eventName");
const description=document.getElementById("description");
const eligibility=document.getElementById("eligibility");
const duration=document.getElementById("duration");
const prize=document.getElementById("prize");
const eventVenue=document.getElementById("eventVenue");

event.addEventListener("change",()=>{

    if(event.value===""){

        eventName.textContent="-";
        description.textContent="Select an event to view details.";

        eligibility.value="";
        duration.value="";
        prize.value="";
        eventVenue.value="";

        return;

    }

    const data=eventData[category.value][event.value];

    eventName.textContent=event.value;
    description.textContent=data.description;

    eligibility.value=data.eligibility;
    duration.value=data.duration;
    prize.value=data.prize;
    eventVenue.value=data.venue;

});
// ===============================
// TEAM SECTION SHOW / HIDE
// ===============================

const participation = document.getElementsByName("participation");
const teamSection = document.getElementById("teamSection");

participation.forEach((radio) => {

    radio.addEventListener("change", () => {

        if (radio.checked && radio.value === "Team") {

            teamSection.style.display = "block";

        } else if (radio.checked && radio.value === "Individual") {

            teamSection.style.display = "none";

        }

    });

});

// ===============================
// FORM SUBMIT
// ===============================

const form = document.getElementById("myForm");

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const data = {

        name: document.getElementById("name").value,
        roll: document.getElementById("roll").value,
        gender: document.getElementById("gender").value,
        dob: document.getElementById("dob").value,
        mobile: document.getElementById("mobile").value,
        email: document.getElementById("email").value,

        college: document.getElementById("college").value,
        university: document.getElementById("university").value,
        department: document.getElementById("department").value,
        year: document.getElementById("year").value,
        city: document.getElementById("city").value,
        state: document.getElementById("state").value,

        category: category.value,
        event: event.value,

        participation: document.querySelector(
            'input[name="participation"]:checked'
        ).value,

        teamName: document.getElementById("teamName").value,
        members: document.getElementById("members").value,
        leaderName: document.getElementById("leaderName").value,
        leaderMobile: document.getElementById("leaderMobile").value,

        payment: document.getElementById("payment").value,
        emergency: document.getElementById("emergency").value,
        source: document.getElementById("source").value,
        notes: document.getElementById("notes").value

    };

    try {

        const response = await fetch("http://localhost:5000/register", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(data)

        });

        const result = await response.text();

        alert(result);

        form.reset();

        teamSection.style.display = "none";

        eventName.textContent = "-";
        description.textContent = "Select an event to view details.";

        eligibility.value = "";
        duration.value = "";
        prize.value = "";
        eventVenue.value = "";

    }

    catch (error) {

        alert("Error connecting to server");

        console.log(error);

    }

});