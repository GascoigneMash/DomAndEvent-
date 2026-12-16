const teams = [
  { id: 1, team: "Gor Mahia", played: 10, won: 7, drawn: 2, lost: 1, goalsFor: 18, goalsAgainst: 7 },
  { id: 2, team: "AFC Leopards", played: 10, won: 5, drawn: 3, lost: 2, goalsFor: 14, goalsAgainst: 10 },
  { id: 3, team: "Tusker FC", played: 10, won: 6, drawn: 1, lost: 3, goalsFor: 16, goalsAgainst: 11 },
  { id: 4, team: "Kakamega Homeboyz", played: 10, won: 4, drawn: 4, lost: 2, goalsFor: 12, goalsAgainst: 9 },
  { id: 5, team: "Bandari FC", played: 10, won: 3, drawn: 3, lost: 4, goalsFor: 10, goalsAgainst: 13 },
  { id: 6, team: "Posta Rangers", played: 10, won: 2, drawn: 2, lost: 6, goalsFor: 8, goalsAgainst: 17 },
];

let sortBy = "points";
function render() {
    teams.sort((a, b) => {
        if (sortBy === "points") {
            const pointsA = a.won * 3 + a.drawn;
            const pointsB = b.won * 3 + b.drawn;
            return pointsB - pointsA;
            if (pointsB !== pointsA){ return pointsB - pointsA;}
            
            return (b.goalsFor - b.goalsAgainst) - (a.goalsFor - a.goalsAgainst);
        } else if (sortBy === "goalsFor") {
            return b.goalsFor - a.goalsFor;
        }
    });


const tbody = document.getElementById("league-table");
const homeTeamInput = document.getElementById("home-team");
const awayTeamInput = document.getElementById("away-team");
tbody.innerHTML = "";
homeTeamInput.innerHTML = "";
awayTeamInput.innerHTML = "";

teams.forEach((team, index) => {
    const row = document.createElement("tr");
    const points = team.won * 3 + team.drawn;
    const goalDifference = team.goalsFor - team.goalsAgainst;
    
    const values = [
        index + 1,
        team.team,
        team.played,
        team.won,
        team.drawn,
        team.lost,
        team.goalsFor,
        team.goalsAgainst,
        goalDifference,
        points
    
    ];

    values.forEach(value => {
        const td = document.createElement("td");
        td.textContent = value;
        row.appendChild(td);
    });
    tbody.appendChild(row);

    const homeOption = document.createElement("option");
    homeOption.value = team.id;
    homeOption.textContent = team.team;
    homeTeamInput.appendChild(homeOption);

    const awayOption = document.createElement("option");
    awayOption.value = team.id;
    awayOption.textContent = team.team;
    awayTeamInput.appendChild(awayOption);
});

}

document.getElementById("points").addEventListener("click", () => {
    sortBy = "points";
    render();
});

document.getElementById("gf").addEventListener("click", () => {
    sortBy = "goalsFor";
    render();
});

document.getElementById("record-results-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const homeTeamId = parseInt(document.getElementById("home-team").value);
    const awayTeamId = parseInt(document.getElementById("away-team").value);
    const homeScore = parseInt(document.getElementById("home-score").value);
    const awayScore = parseInt(document.getElementById("away-score").value);

    const homeTeam = teams.find(team => team.id === homeTeamId);
    const awayTeam = teams.find(team => team.id === awayTeamId);

     if (homeTeamId === awayTeamId) {
        alert("Home and Away teams cannot be the same.");
        return;
    }
    

    if (homeScore > awayScore) {
        homeTeam.won++;
        awayTeam.lost++;
    } else if (homeScore < awayScore) {
        homeTeam.lost++;
        awayTeam.won++;
    } else {
        homeTeam.drawn++;
        awayTeam.drawn++;
    }

    homeTeam.played++;
    awayTeam.played++;

    homeTeam.goalsFor += homeScore;
    homeTeam.goalsAgainst += awayScore;
    awayTeam.goalsFor += awayScore;
    awayTeam.goalsAgainst += homeScore;

    event.target.reset();
    render();
});

document.getElementById("add-team-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const nameInput = document.getElementById("team-name");
    const newTeam = nameInput.value.trim();
    if (!newTeam) return;
    teams.push({
        id: teams.length + 1,
        team: newTeam,
        played: 0,
        won: 0,
        drawn: 0,
        lost: 0,
        goalsFor: 0,
        goalsAgainst: 0
    });
    event.target.reset();
    render();
});

render();


