const cl = console.log;

const stdForm = document.getElementById("stdForm");

const fnameControl = document.getElementById("fname");
const lnameControl = document.getElementById("lname");
const emailControl = document.getElementById("email");
const contactControl = document.getElementById("contact");
const ageControl = document.getElementById("age");
const genderControl = document.getElementById("gender");
const bGroupControl = document.getElementById("bGroup");

const stdList = document.getElementById("stdList");

const submitBtn = document.getElementById("submitBtn");
const updateBtn = document.getElementById("updateBtn");

// Database

let stdArr = [];

if (localStorage.getItem("stdArr")) {

    stdArr = JSON.parse(localStorage.getItem("stdArr"));

}
// save data 
function saveToloclstorage(){
    localstorage.setiteam("stdArr,JSON.stringify"("stdArr"));
}

// Read functionality

function createList(arr) {

    let result = "";

    arr.forEach(ele => {

        result += `

        <li class="list-group-item mb-3" id="${ele.stdID}">

            <div class="d-flex justify-content-between">

                <div>

                    <h5>${ele.fname} ${ele.lname}</h5>

                    <p class="mb-1">
                        <strong>Email:</strong> ${ele.email}
                    </p>

                    <p class="mb-1">
                        <strong>Contact:</strong> ${ele.contact}
                    </p>

                    <p class="mb-1">
                        <strong>Age:</strong> ${ele.age}
                    </p>

                    <p class="mb-1">
                        <strong>Gender:</strong> ${ele.gender}
                    </p>

                    <p class="mb-
                    <p class="mb-1">
                        <strong>Blood Group:</strong> ${ele.bGroup}
                    </p>

                </div>

                <div>

                    <button type="button"
                    class="btn btn-info"
                    data-id="${ele.stdID}"
                    onclick="onEdit(this)">
                        Edit
                    </button>

                    <button type="button"
                    class="btn btn-danger"
                    data-id="${ele.stdID}"
                    onclick="onRemove(this)">
                        Remove
                    </button>

                </div>

            </div>

        </li>`

        ;

    });

    stdList.innerHTML = result;

}
// Edit functionality

function onEdit(ele) {

    let EDIT_ID = ele.closest("li").id
    console.log(EDIT_ID)

    let EDIT_OBJ = stdArr.find(std => {

        return std.stdID === EDIT_ID;

    });

    fnameControl.value = EDIT_OBJ.fname;
    lnameControl.value = EDIT_OBJ.lname;
    emailControl.value = EDIT_OBJ.email;
    contactControl.value = EDIT_OBJ.contact;
    ageControl.value = EDIT_OBJ.age;
    genderControl.value = EDIT_OBJ.gender;
    bGroupControl.value = EDIT_OBJ.bGroup;

    submitBtn.classList.add("d-none");

    updateBtn.classList.remove("d-none");

    fnameControl.setAttribute("data-edit-id", EDIT_ID);

}



createList(stdArr);


// create function

function onStdArr(eve) {

    eve.preventDefault();

    let stdObj = {

        fname: fnameControl.value,
        lname: lnameControl.value,
        email: emailControl.value,
        contact: contactControl.value,
        age: ageControl.value,
        gender: genderControl.value,
        bGroup: bGroupControl.value,

        stdID: crypto.randomUUID()

    };

    stdArr.push(stdObj);

    saveTolocalstorage();

    createList(stdArr);

    stdForm.reset();

    Swal.fire({
        title: "Student added successfully!",
        icon: "success",
        timer: 3000
    });

}
stdForm.addEventListener("submit", onStdArr);


//update function

    eve.preventDefault();

    let stdObj = {

        fname: fnameControl.value,
        lname: lnameControl.value,
        email: emailControl.value,
        contact: contactControl.value,
        age: ageControl.value,
        gender: genderControl.value,
        bGroup: bGroupControl.value,

        stdID: crypto.randomUUID()

    };

    stdArr.push(stdObj);

    saveTolocalstorage();

    createList(stdArr);

    stdForm.reset();

    Swal.fire({
        title: "Student added successfully!",
        icon: "success",
        timer: 3000
    });



stdForm.addEventListener("submit", onStdArr);

// Update functionality

function onStdUpdate() {

    let UPDATE_ID = fnameControl.getAttribute("data-edit-id");

    let UPDATED_OBJ = stdArr.find(std => {

        return std.stdID === UPDATE_ID;

    });
 
    UPDATED_OBJ.fname = fnameControl.value;
    UPDATED_OBJ.lname = lnameControl.value;
    UPDATED_OBJ.email = emailControl.value;
    UPDATED_OBJ.contact = contactControl.value;
    UPDATED_OBJ.age = ageControl.value;
    UPDATED_OBJ.gender = genderControl.value;
    UPDATED_OBJ.bGroup = bGroupControl.value;

    saveTolocalstorage();

    stdForm.reset();

    updateBtn.classList.add("d-none");

    submitBtn.classList.remove("d-none");

    fnameControl.removeAttribute("data-edit-id");

    createList(stdArr);

    Swal.fire({
        title: "Student updated successfully!",
        icon: "success",
        timer: 3000
    });

}

updateBtn.addEventListener("click", onStdUpdate);


// Remove functionality

function onRemove(ele) {

    let getconfirm = confirm("Are you sure?");

    if (getconfirm) {

        let REMOVE_ID = ele.dataset.id;

        let removeIndex = stdArr.findIndex(std => {

            return std.stdID === REMOVE_ID;

        });

        if (removeIndex !== -1) {

            stdArr.splice(removeIndex, 1)

        }

        saveTolocalstorage();

        createList(stdArr);

        Swal.fire({
            title: "Student removed successfully!",
            icon: "success",
            timer: 3000
        });

    }

}

// updateBtn.addEventListener('click', onUpdate)


