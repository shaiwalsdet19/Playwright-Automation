let browser = "Firefox";
// switch grouping is used to group multiple cases together and execute the same block of code for those cases.
switch (browser) {
    case "Chrome": 
    case "Edge":
    case "Brave":
    case "Opera":
        console.log("Chromium Project!"); 
        break;
    case "Firefox":
        console.log("Mozilla Project!");
        break;
    case "Safari":
        console.log("Apple browser — uses JavaScriptCore engine");
        break;
    default:
        console.log("Unknown browser — manual testing needed");

}