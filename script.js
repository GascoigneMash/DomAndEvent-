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
        } else if (sortBy === "goalsFor") {
            return b.goalsFor - a.goalsFor;
        } else if (sortBy === "goalsAgainst") {
            return a.goalsAgainst - b.goalsAgainst;
        }
    }
}
