
// Q1. Create a JSON Object
let student = {
    name: "Arun",
    age: 25,
    department: "IT"
};

console.log("Q1:", student);


// Q2. Access JSON Properties
let student2 = {
    name: "Arun",
    city: "Bangalore"
};

console.log("Q2 Name:", student2.name);
console.log("Q2 City:", student2.city);


// Q3. Convert JSON into JavaScript Object
let jsonData = '{"name":"Arun","age":25}';

let obj = JSON.parse(jsonData);

console.log("Q3:", obj.name);


// Q4. Convert JavaScript Object into JSON
let student3 = {
    name: "Arun",
    age: 25,
    city: "Bangalore"
};

let jsonString = JSON.stringify(student3);

console.log("Q4:", jsonString);


// Q5. Create a Simple XML Document
let xmlData = `
<student>
    <name>Kumar</name>
    <age>23</age>
    <department>CSE</department>
</student>`;

console.log("Q5: XML Document");
console.log(xmlData);


// Q6 to Q10. Fetch API Questions
async function runFetchQuestions() {

    // Q6. Fetch User Name
    try {
        let response = await fetch(
            "https://jsonplaceholder.typicode.com/users/1"
        );

        let data = await response.json();

        console.log("Q6 Name:", data.name);

    } catch (error) {
        console.log("Q6 Error:", error.message);
    }


    // Q7. Fetch User Phone Number
    try {
        let response = await fetch(
            "https://jsonplaceholder.typicode.com/users/3"
        );

        let data = await response.json();

        console.log("Q7 Phone:", data.phone);

    } catch (error) {
        console.log("Q7 Error:", error.message);
    }


    // Q8. Display Multiple Users
    try {
        let response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        let data = await response.json();

        console.log("Q8 Users:");

        data.forEach(user => {
            console.log(user.name);
        });

    } catch (error) {
        console.log("Q8 Error:", error.message);
    }


    // Q9. Fetch Company Name and Website
    try {
        let response = await fetch(
            "https://jsonplaceholder.typicode.com/users/4"
        );

        let data = await response.json();

        console.log("Q9 Company:", data.company.name);
        console.log("Q9 Website:", data.website);

    } catch (error) {
        console.log("Q9 Error:", error.message);
    }


    // Q10. Handle Errors Using Fetch API
    try {
        let response = await fetch( "https://jsonplaceholder.typicode.com/users/3");

        if (!response.ok) {
            throw new Error("HTTP Error: " + response.status);
        }

        let data = await response.json();

        console.log("Q10:", data.name);

    } catch (error) {
        console.log("Q10 Error fetching data:", error.message);
    }
}


// Run Q6 to Q10
runFetchQuestions();
