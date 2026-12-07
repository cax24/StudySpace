const sound = ["silent", "quiet", "collaborative", "social"];
const light = ["dim", "natural", "bright"];
const amenities = [
  "Whiteboard Wall",
  "Adjustable Table",
  "Display Screen",
  "HDMI port",
  "USBC port",
  "Desktop + PC Monitor",
  "Charging Station",
  "Water Cooler",
  "Printer"
];
const crowd = ["Not too busy", "Moderately busy", "Busy"];
const type = ["solo", "group"];

const studySpaces = [
    {
        id: "headspace-room",
        name: "HeadSpace Room",
        location: "Library Floor 1",
        availability: "Available",
        attendees: "Solo",
        crowd: "Not too busy",
        sound: "Quiet",
        light: "Natural light",
        amenities: ["Table", "Plugs"],
        image: "../assets/library.jpg"
    },
    {
        id: "cafe-ug",
        name: "Café UG",
        location: "Cafeteria",
        availability: "Unavailable",
        attendees: "Group",
        crowd: "Busy",
        sound: "Loud",
        light: "Bright",
        amenities: ["Table"],
        image: "../assets/cafe.jpg"
    },
    {
        id: "library-group-study-room",
        name: "Library Group Study Room",
        location: "Library Floor 2",
        availability: "Available",
        attendees: "Group",
        crowd: "Moderately busy",
        sound: "Silent",
        light: "Natural light",
        amenities: ["Presenting board", "Table", "Plugs"],
        image: ""
    },
    {
        id: "cmp-common-room",
        name: "CMP Common Room",
        location: "CMP Building",
        availability: "Available",
        attendees: "Group",
        crowd: "Not too busy",
        sound: "Moderate",
        light: "Bright",
        amenities: ["Presenting board", "Table", "Plugs"],
        image: ""
    },
    {
        id: "postgraduate-cafe",
        name: "Postgraduate Café",
        location: "Postgraduate Building",
        availability: "Available",
        attendees: "Group",
        crowd: "Not too busy",
        sound: "Moderate",
        light: "Dim",
        amenities: ["Table", "Plugs"],
        image: ""
    },
    {
        id: "undergraduate-study-area",
        name: "Undergraduate Study Area",
        location: "Undergraduate Building",
        availability: "Available",
        attendees: "Solo",
        crowd: "Not too busy",
        sound: "Quiet",
        light: "Natural light",
        amenities: ["Table", "Plugs"],
        image: ""
    },
    {
        id: "tpsc-0-02-pod-a",
        name: "TPSC 0.02 POD A",
        location: "TPSC Building",
        availability: "Available",
        attendees: "Group",
        crowd: "Not too busy",
        sound: "Moderate",
        light: "Natural light",
        amenities: ["Presenting board", "Table", "Plugs"],
        image: ""
    },
    {
        id: "tpsc-0-02-pod-b",
        name: "TPSC 0.02 POD B",
        location: "TPSC Building",
        availability: "Available",
        attendees: "Group",
        crowd: "Not too busy",
        sound: "Moderate",
        light: "Natural light",
        amenities: ["Presenting board", "Table", "Plugs"],
        image: ""
    }
];
