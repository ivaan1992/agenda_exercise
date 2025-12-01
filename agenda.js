const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const agenda = [];
let allContacts = 0;

function showMenu() {
    console.log("1 - Add contact");
    console.log("2 - See contacts");
    console.log("3 - Exit");

    rl.question("Option: ", (option) => {
        if (option == "1"){
            addContact();
        }
        if (option == "2") {
            seeContacts();
        }

        if (option == "3") {
            rl.close();
        }
    })
}

function addContact() {
    rl.question("Name: ", (name) => {
        rl.question("Phone: ", (phone) => {
            rl.question("Email: ", (email) => {
                agenda.push([name, phone, email])
                allContacts++;
                showMenu();
            })
        })
    })
}

function seeContacts() {
    for(let i=0; i <allContacts; i++) {
        console.log(agenda[i]);
    }
    showMenu();
}

showMenu();


