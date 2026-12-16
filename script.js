const teams = [
  { id: 1, team: "Gor Mahia", played: 10, won: 7, drawn: 2, lost: 1, goalsFor: 18, goalsAgainst: 7 },
  { id: 2, team: "AFC Leopards", played: 10, won: 5, drawn: 3, lost: 2, goalsFor: 14, goalsAgainst: 10 },
  { id: 3, team: "Tusker FC", played: 10, won: 6, drawn: 1, lost: 3, goalsFor: 16, goalsAgainst: 11 },
  { id: 4, team: "Kakamega Homeboyz", played: 10, won: 4, drawn: 4, lost: 2, goalsFor: 12, goalsAgainst: 9 },
  { id: 5, team: "Bandari FC", played: 10, won: 3, drawn: 3, lost: 4, goalsFor: 10, goalsAgainst: 13 },
  { id: 6, team: "Posta Rangers", played: 10, won: 2, drawn: 2, lost: 6, goalsFor: 8, goalsAgainst: 17 },
];
let id;
 function addTeam(team) {
    id= teams.length +1 ;
    teams.push({ id , team: team, played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0 });
    console.log(teams);
 }
const teamform= document.getElementById("teamForm");
const teamvalue= document.getElementById("teamName");
// teamform.addEventListener("submit", (event) => {
//     event.preventDefault();
//     const teamName = teamvalue.value.trim();
//     if (teamName === "") return;
//     addTeam(teamName);
//     teamvalue.value = "";
// });
//function to populate the dropdown 

function populateTeamOptions() {

    // Clear both dropdowns
    team1Select.innerHTML = "";
    team2Select.innerHTML = "";

    // Create a placeholder option for each dropdown
    const placeholder1 = document.createElement("option");
    placeholder1.value = "";
    placeholder1.textContent = "Select home team";

    const placeholder2 = document.createElement("option");
    placeholder2.value = "";
    placeholder2.textContent = "Select away team";

    team1Select.appendChild(placeholder1);
    team2Select.appendChild(placeholder2);

    // Loop through the teams array
    teams.forEach((team) => {

        const option1 = document.createElement("option");
        option1.value = team.team;
        option1.textContent = team.team;

        const option2 = document.createElement("option");
        option2.value = team.team;
        option2.textContent = team.team;

        team1Select.appendChild(option1);
        team2Select.appendChild(option2);
    });
}



// Take and record the  matches 
const matchForm = document.getElementById("matchForm");
const team1Select = document.getElementById("team1");
const team2Select = document.getElementById("team2");
const team1GoalsInput = document.getElementById("score1");
const team2GoalsInput = document.getElementById("score2");

// matchForm.addEventListener("submit", (event) => {
//     event.preventDefault();
//     const team1value = team1Select.value;
//     const team2value = team2Select.value;
//     const team1Goals = parseInt(team1GoalsInput.value);
//     const team2Goals = parseInt(team2GoalsInput.value);
//     console.log(`Team 1: ${team1value}, Team 2: ${team2value}, Score: ${team1Goals}-${team2Goals}`);
//     return recordMatch={'team1value': team1value, 'team2value': team2value, 'team1Goals': team1Goals, 'team2Goals': team2Goals};
// });


//ffunction to record the match results 

function recordMatch({ team1value, team2value, team1Goals, team2Goals }) {

    // Find the two teams using their names
    const homeTeam = teams.find((team) => team.team === team1value);
    const awayTeam = teams.find((team) => team.team === team2value);

    // Validate the selected teams
    if (!homeTeam || !awayTeam) {
        alert("Please select valid teams.");
        return;
    }

    if (homeTeam === awayTeam) {
        alert("A team cannot play against itself.");
        return;
    }

    // Validate the scores
    if (
        !Number.isInteger(team1Goals) ||
        !Number.isInteger(team2Goals) ||
        team1Goals < 0 ||
        team2Goals < 0
    ) {
        alert("Please enter valid non-negative whole-number scores.");
        return;
    }

    // Update matches played
    homeTeam.played++;
    awayTeam.played++;

    // Update goals scored and conceded
    homeTeam.goalsFor += team1Goals;
    homeTeam.goalsAgainst += team2Goals;

    awayTeam.goalsFor += team2Goals;
    awayTeam.goalsAgainst += team1Goals;

    // Determine the match result
    if (team1Goals > team2Goals) {
        homeTeam.won++;
        awayTeam.lost++;
    } 
    else if (team2Goals > team1Goals) {
        awayTeam.won++;
        homeTeam.lost++;
    } 
    else {
        homeTeam.drawn++;
        awayTeam.drawn++;
    }

    // Refresh the application
    renderApp();

    // Clear the score inputs after successful recording
    matchForm.reset();
}



// function to calculate points 
function calculatePoints() {
    teams.forEach((team) => {
        team.points = (team.won * 3 )+ team.drawn;
    });
};
function calculateGoalDifference(){
    teams.forEach((team) => {
        team.goalDifference = team.goalsFor - team.goalsAgainst;
    });
}

function calculateSummary(){
    let totalteams= teams.length;
    let totalmatches= teams.reduce((sum, team) => sum + team.played, 0);
    let ttmatches= totalmatches/2;
    let totalgoals= teams.reduce((sum, team) => sum + team.goalsFor, 0);
    return {'totalTeams': totalteams, 'totalMatches': ttmatches, 'totalGoals': totalgoals};
}


//function to render the application

function renderTable() {

    const tableBody = document.getElementById("leagueTableBody");

    // Clear previous table rows
    tableBody.innerHTML = "";

    // Sort teams by points, then goal difference
    const sortedTeams = [...teams].sort((a, b) => {
        return b.points - a.points ||
               b.goalDifference - a.goalDifference;
    });

    // Create a row for each team
    sortedTeams.forEach((team, index) => {

        const row = document.createElement("tr");

        const values = [
            index + 1,
            team.team,
            team.played,
            team.won,
            team.drawn,
            team.lost,
            team.goalsFor,
            team.goalsAgainst,
            team.goalDifference,
            team.points
        ];

        values.forEach((value) => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        tableBody.appendChild(row);
    });
}
//rendering the summary of the league

function renderSummary() {
    const summary = calculateSummary();

    document.getElementById("totalTeams").textContent =
        summary.totalTeams;

    document.getElementById("totalMatches").textContent =
        summary.totalMatches;

    document.getElementById("totalGoals").textContent =
        summary.totalGoals;
}
//this function will render the entire application

function renderApp() {

    calculatePoints();

    calculateGoalDifference();

    renderTable();

    renderSummary();
}
// this function will initialize the application

function initializeApp() {

    // Populate the team dropdowns
    populateTeamOptions();

    // Calculate and display initial league data
    renderApp();

    // Listen for team registration
    teamform.addEventListener("submit", (event) => {

        event.preventDefault();

        const teamName = teamvalue.value.trim();

        if (teamName === "") return;

        addTeam(teamName);

        // Refresh dropdowns and displayed information
        populateTeamOptions();
        renderApp();

        teamvalue.value = "";
    });

    // Listen for match submissions
    matchForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const team1value = team1Select.value;
        const team2value = team2Select.value;

        const team1Goals = Number(team1GoalsInput.value);
        const team2Goals = Number(team2GoalsInput.value);

        recordMatch({
            team1value,
            team2value,
            team1Goals,
            team2Goals
        });
    });
}

// Start the application
initializeApp();
