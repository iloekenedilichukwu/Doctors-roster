
// 1. DEPARTMENTS


const departments = [
    "Medicine",
    "Surgery",
    "Paediatrics",
    "Obstetrics & Gynaecology"
];


// 2. DOCTORS ARRAY


let doctors = [];



// 3. GET HTML ELEMENTS


const doctorList =
    document.querySelector("#doctorList");

const statusMessage =
    document.querySelector("#status");

const doctorCount =
    document.querySelector(
        "#doctor-count"
    );

const dateCount =
    document.querySelector(
        "#date-count"
    );

const assignmentCount =
    document.querySelector(
        "#assignment-count"
    );   
    
const showDoctors =
    document.querySelector(
        "#show-doctors"
    );

const showDates =
    document.querySelector(
        "#show-dates"
    );

const showRoster =
    document.querySelector(
        "#show-roster"
    );  
    
const dateSelect =
    document.querySelector("#date-select");

const departmentSelect =
    document.querySelector("#department-select");

const showDutyButton =
    document.querySelector("#show-duty");

const result =
    document.querySelector("#result");    



// 4. ASSIGN RANK

// Every department has 25 doctors:

// 8 House Officers
// 6 Medical Officers
// 5 Registrars
// 4 Senior Registrars
// 2 Consultants

// Total = 25


function assignRank(position) {

    if (position < 8) {
        return "House Officer";
    }

    if (position < 14) {
        return "Medical Officer";
    }

    if (position < 19) {
        return "Registrar";
    }

    if (position < 23) {
        return "Senior Registrar";
    }

    return "Consultant";
}



// 5. FETCH 100 PEOPLE FROM API


async function fetchDoctors() {

    try {

        statusMessage.textContent =
            "Fetching 100 doctors...";


        const response = await fetch(
            "https://randomuser.me/api/?results=100"
        );


        if (!response.ok) {

            throw new Error(
                "Failed to fetch doctors"
            );

        }


        const data =
            await response.json();


    
        // 6. TRANSFORM API PEOPLE
        // INTO DOCTOR OBJECTS
    

        doctors = data.results.map(
            function (person, index) {

                // Exactly even department distribution

                const department =
                    departments[
                        index % departments.length
                    ];


                // Position inside department:
                // 0 to 24

                const positionInDepartment =
                    Math.floor(
                        index / departments.length
                    );


                return {

                    id:
                        person.login.uuid,

                    name:
                        "Dr. "
                        +
                        person.name.first
                        +
                        " "
                        +
                        person.name.last,

                    department:
                        department,

                    rank:
                        assignRank(
                            positionInDepartment
                        )

                };

            }
        );


       
        // 7. STORE IN localStorage
       

        localStorage.setItem(
            "doctors",
            JSON.stringify(doctors)
        );


        
        // 8. DISPLAY
       
        displayDoctors();

    }

    catch (error) {

        statusMessage.textContent =
            "Could not load doctors.";

        console.error(error);

    }

}



// 9. DISPLAY DOCTORS


function displayDoctors() {

    statusMessage.textContent =
        `${doctors.length} doctors loaded.`;

    doctorCount.textContent =
    doctors.length;    


    doctorList.innerHTML =
        "";


    doctors.forEach(
        function (doctor) {

            const doctorCard =
                document.createElement("div");
                doctorCard.className = "doctor-card";


            doctorCard.innerHTML = `

                <h3>
                    ${doctor.name}
                </h3>

                <p>
                    ID: ${doctor.id}
                </p>

                <p>
                    Department:
                    ${doctor.department}
                </p>

                <p>
                    Rank:
                    ${doctor.rank}
                </p>

                <hr>

            `;


            doctorList.appendChild(
                doctorCard
            );

        }
    );

}


// 10. START STAGE 1
// CHECK STORAGE FIRST


function startApp() {

    const storedDoctors =
        localStorage.getItem("doctors");


    if (storedDoctors) {

        doctors =
            JSON.parse(storedDoctors);


        displayDoctors();

    } else {

        fetchDoctors();

    }

}


// START THE APP

startApp();




// 1. MAIN DUTY DATES ARRAY

let dutyDates = [];


// 2. CREATE DUTY-DATES CONTAINER

const dutySection =
    document.createElement("section");

dutySection.id =
    "duty-section";

dutySection.innerHTML = `
    <h2>Duty Dates</h2>

    <p id="duty-status"></p>

    <div id="duty-date-list"></div>
`;

document
    .querySelector("#main-content")
    .appendChild(dutySection);


// 3. SELECT CREATED HTML ELEMENTS

const dutyDateList =
    document.querySelector(
        "#duty-date-list"
    );

const dutyStatus =
    document.querySelector(
        "#duty-status"
    );


// 4. FORMAT DATE AS YYYY-MM-DD

function formatDate(date) {

    const year =
        date.getFullYear();

    const month =
        String(
            date.getMonth() + 1
        ).padStart(2, "0");

    const day =
        String(
            date.getDate()
        ).padStart(2, "0");

    return (
        year
        + "-"
        + month
        + "-"
        + day
    );
}


// 5. CREATE 30 DUTY DATES

function generateDutyDates() {

    dutyDates = [];

    const today =
        new Date();


    for (
        let index = 0;
        index < 30;
        index++
    ) {

        const currentDate =
            new Date(today);

        currentDate.setDate(
            today.getDate() + index
        );


        const dayName =
            currentDate.toLocaleDateString(
                "en-US",
                {
                    weekday: "long"
                }
            );


        const dayNumber =
            currentDate.getDay();


        const isWeekend =
            dayNumber === 0
            ||
            dayNumber === 6;


        const formattedDate =
            formatDate(currentDate);


        const dutyDate = {

            id:
                formattedDate,

            date:
                formattedDate,

            dayName:
                dayName,

            isWeekend:
                isWeekend
        };


        dutyDates.push(
            dutyDate
        );
    }


    localStorage.setItem(
        "dutyDates",
        JSON.stringify(dutyDates)
    );


    displayDutyDates();

    populateDateSelect();


    dutyStatus.textContent =
        "30 duty dates generated";

    dateCount.textContent =
    dutyDates.length;    
}


// 6. DISPLAY DUTY DATES

function displayDutyDates() {

    dutyDateList.innerHTML = "";


    dutyDates.forEach(
        function (dutyDate) {

            const dateCard =
                document.createElement(
                    "div"
                );


            dateCard.className =
                "duty-date-card";


            dateCard.innerHTML = `
                <h3>${dutyDate.date}</h3>

                <p>
                    ${dutyDate.dayName}
                </p>

                <p>
                    ${
                        dutyDate.isWeekend
                            ? "Weekend"
                            : "Weekday"
                    }
                </p>
            `;


            dutyDateList.appendChild(
                dateCard
            );
        }
    );
}


// 7. STARTUP / PERSISTENCE LOGIC

const savedDutyDates =
    localStorage.getItem(
        "dutyDates"
    );


if (savedDutyDates) {

    dutyDates =
        JSON.parse(
            savedDutyDates
        );


    displayDutyDates();

    populateDateSelect();


    dutyStatus.textContent =
        "Duty dates loaded from storage";

    dateCount.textContent =
    dutyDates.length;    

}

else {

    generateDutyDates();

}

// ========================================
// STAGE 3
// Create Duty Roster
// ========================================


// ----------------------------------------
// 1. MAIN DUTY ROSTER ARRAY
// ----------------------------------------

let dutyRoster = [];


// ----------------------------------------
// 2. CREATE DUTY ROSTER CONTAINER
// ----------------------------------------

const rosterSection =
    document.createElement("section");

rosterSection.id =
    "roster-section";

rosterSection.innerHTML = `
    <h2>Departmental Duty Roster</h2>

    <p id="roster-status">
        Loading roster...
    </p>

    <div id="roster-list"></div>
`;

document
    .querySelector("#main-content")
    .appendChild(rosterSection);


// ----------------------------------------
// 3. SELECT CREATED HTML ELEMENTS
// ----------------------------------------

const rosterList =
    document.querySelector(
        "#roster-list"
    );

const rosterStatus =
    document.querySelector(
        "#roster-status"
    );
// ----------------------------------------
// 4. GET DOCTORS IN A DEPARTMENT
// ----------------------------------------

function getDepartmentDoctors(
    department
) {

    return doctors.filter(
        function (doctor) {

            return (
                doctor.department
                ===
                department
            );

        }
    );

}

// ----------------------------------------
// 5. BUILD DUTY TEAM
// ----------------------------------------

function buildDutyTeam(
    department,
    dayIndex
) {

    const departmentDoctors =
        getDepartmentDoctors(
            department
        );


    const houseOfficers =
        departmentDoctors.filter(
            doctor =>
                doctor.rank ===
                "House Officer"
        );


    const medicalOfficers =
        departmentDoctors.filter(
            doctor =>
                doctor.rank ===
                "Medical Officer"
        );


    const registrars =
        departmentDoctors.filter(
            doctor =>
                doctor.rank ===
                "Registrar"
        );


    const seniorRegistrars =
        departmentDoctors.filter(
            doctor =>
                doctor.rank ===
                "Senior Registrar"
        );


    const consultants =
        departmentDoctors.filter(
            doctor =>
                doctor.rank ===
                "Consultant"
        );


    const team = [];


    team.push(

        houseOfficers[
            dayIndex %
            houseOfficers.length
        ]

    );


    team.push(

        houseOfficers[
            (
                dayIndex + 1
            )
            %
            houseOfficers.length
        ]

    );


    team.push(

        medicalOfficers[
            dayIndex %
            medicalOfficers.length
        ]

    );


    team.push(

        registrars[
            dayIndex %
            registrars.length
        ]

    );


    if (
        dayIndex % 2 === 0
    ) {

        team.push(

            seniorRegistrars[
                Math.floor(
                    dayIndex / 2
                )
                %
                seniorRegistrars.length
            ]

        );

    }


    if (
        dayIndex % 5 === 0
    ) {

        team.push(

            consultants[
                Math.floor(
                    dayIndex / 5
                )
                %
                consultants.length
            ]

        );

    }


    return team;

}


// ----------------------------------------
// 6. GENERATE DUTY ROSTER
// ----------------------------------------

function generateDutyRoster() {

    dutyRoster = [];


    dutyDates.forEach(

        function (dutyDate, dayIndex) {

            departments.forEach(

                function (department) {

                    const team =
                        buildDutyTeam(
                            department,
                            dayIndex
                        );


                    const assignment = {

                        id:
                            dutyDate.id
                            + "-"
                            + department,

                        date:
                            dutyDate.date,

                        dayName:
                            dutyDate.dayName,

                        department:
                            department,

                        doctors:
                            team

                    };


                    dutyRoster.push(
                        assignment
                    );

                }

            );

        }

    );


    localStorage.setItem(

        "dutyRoster",

        JSON.stringify(
            dutyRoster
        )

    );


    displayDutyRoster();

    assignmentCount.textContent =
    dutyRoster.length;


    rosterStatus.textContent =
        dutyRoster.length
        +
        " duty assignments generated";

}

// ----------------------------------------
// 7. DISPLAY DUTY ROSTER
// ----------------------------------------

function displayDutyRoster() {

    rosterList.innerHTML = "";


    dutyRoster.forEach(

        function (assignment) {

            const rosterCard =
                document.createElement(
                    "div"
                );


            rosterCard.className =
                "roster-card";


            rosterCard.innerHTML = `

                <h3>

                    ${assignment.date}

                    (${assignment.dayName})

                </h3>

                <h4>

                    ${assignment.department}

                </h4>

                <ul>

                    ${assignment.doctors.map(

                        function (doctor) {

                            return `

                                <li>

                                    ${doctor.rank}

                                    -

                                    ${doctor.name}

                                </li>

                            `;

                        }

                    ).join("")}

                </ul>

                <hr>

            `;


            rosterList.appendChild(

                rosterCard

            );

        }

    );

}

function populateDateSelect() {

    dateSelect.innerHTML = "";

    dutyDates.forEach(function (dutyDate) {

        const option =
            document.createElement("option");

        option.value =
            dutyDate.date;

        option.textContent =
            dutyDate.date;

        dateSelect.appendChild(option);

    });

}

// ----------------------------------------
// 8. STARTUP
// ----------------------------------------

const savedRoster =
    localStorage.getItem(
        "dutyRoster"
    );


if (savedRoster) {

    dutyRoster =
        JSON.parse(
            savedRoster
        );

    displayDutyRoster();

    rosterStatus.textContent =
        "Duty roster loaded from storage";
    
    assignmentCount.textContent =
    dutyRoster.length;    

}

else {

    generateDutyRoster();

}

function showDutyTeam() {

    const selectedDate =
        dateSelect.value;

    const selectedDepartment =
        departmentSelect.value;

    const assignment =
        dutyRoster.find(function (item) {

            return (
                item.date === selectedDate &&
                item.department === selectedDepartment
            );

        });

    if (!assignment) {

        result.innerHTML =
            "<p>No duty team found.</p>";

        return;

    }

    result.innerHTML = `

    <div class="duty-header">

        <h2>
             ${assignment.department}
        </h2>

        <p>
             ${assignment.dayName},
            ${assignment.date}
        </p>

    </div>

    <div class="duty-team">

        ${assignment.doctors.map(function (doctor) {

            return `

                <div class="duty-member">

                    <h4>
                         ${doctor.rank}
                    </h4>

                    <p>
                        ${doctor.name}
                    </p>

                </div>

            `;

        }).join("")}

    </div>

`;

}

showDutyButton.addEventListener(
    "click",
    showDutyTeam
);