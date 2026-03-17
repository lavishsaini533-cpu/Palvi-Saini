function fetchData() {
    return new Promise((resolve) => {

        setTimeout(() => resolve("Data Loaded"), 1000);
    });
}

function testWrong() {
    let data = fetchData();
    console.log("wrong test:", data);
}

testWrong();

async function testCorrect() {
    let data = fetchData();
    console.log("Correct data:", data);
}