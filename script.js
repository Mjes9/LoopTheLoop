const heroes = [ ]
heroes[0] = "Cameron"
heroes.push ("Mjes")
heroes.unshift ("Dr. Hidey")

const groupOne = ["Sofie Mysters", "Jessica Mysters", "Vauch"]
const groupTwo = ["Johnathan", "Reza"]

const worldRoster = groupOne.concat (groupTwo)

const worldItems = [{name: "Humans" , ability: "None" , planet: "Earth"}, {name: "Valgonians" , ability: "Many" , planet: "Earth"}, {name: "Fyrrians" , ability: "Many" , planet: "Fyyro"}]
const worldTimeline = [{time: "Late 1900's" , event: "Kamara is founded" , government: "Democracy"}, {time: "Early 2000's" , event: "Valgonians are forced out of their homes and mistreated." , government: "Questionable"}, {time: "2010's" , event: "Government splits into two factions: UP and DOWN. Civil war ensues." , government: "Split."}]


//Loop the Loop
//Part 1
for (let i = 0; i < 5 ; i += 1) {
    console.log(i)
}

for (let i = 0; i <= heroes.length -1 ; i ++) {
    console.log(heroes[i])
}

for (let i = 0; i < worldRoster.length; i ++) {
    console.log(`${i}: ${worldRoster[i]}`)
}

for (let i = 5; i  >= 0; i --) {
    i === 0 ? console.log("Go!") : console.log(i)
}

//Part 2
let count = 1
while (count <= 5){
    console.log(count)
    count ++
}

let index = 0
const target = worldRoster[4]

while (worldRoster[index] !== target) {
    index ++
    if (worldRoster[index] === target) {
        console.log("Found ", target, " at index", [index])
    }
} 

let lives = 3
while (lives > 0) {
    console.log("Lives remaining: ", lives)
    lives --
    if (lives === 0) {
        console.log("Game Over")
    }
}

//Part 3
for (const item of groupOne) {
    console.log(item)
}

for (const chosen of worldRoster) {
    if (chosen === "Sofie Mysters") {
        console.log(chosen, "is the chosen one!")
    }
    else {
        console.log(chosen)
    }
}

for (const kamaran of worldRoster) {
    if (kamaran === "Reza") {
        continue
    }
    else {
        console.log(kamaran)
    }
}

//Part 4
for (let i = 0; i < worldTimeline.length; i ++) {
    console.log(worldTimeline[i])
}

for (let i = 0; i < worldTimeline.length; i ++) {
    console.log(worldTimeline[i].time)
}

for (let i = 0; i < worldTimeline.length; i++) {
    console.log(worldTimeline[i].time + ":", worldTimeline[i].event)
    console.log("Government:", worldTimeline[i].government)
}