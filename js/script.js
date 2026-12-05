

// department section 

const departmentContainer = document.getElementById("departmentsContainer")
const departmentMessage = document.getElementById("departmentMessage")
const departmentSearch = document.getElementById("departmentSearch")

const departmentsUrl = "http://localhost:3000/departments"

let departments = [];

function getDepartments() {
    departmentMessage.textContent = "Loading Departments..."
    fetch(departmentsUrl)
        .then((response) => {
            if (!response.ok) {
                throw new Error("Failed to Fetch Departments")
            }
            return response.json()
        })
        .then((data) => {
            departments = data
            displayDepartments(departments)
        })
        .catch((error) => {
            console.error("Error: ", error)
            departmentMessage.textContent = "Unable to Load Departments, Please try again Later"
        })
}

function displayDepartments(departmentList) {
    departmentContainer.innerHTML = ""
    departmentMessage.textContent = ""

    if (departmentList.length === 0) {
        departmentMessage.textContent = "No Departments Found"
        return
    }

    departmentList.forEach(function (department) {
        const departmentCard = document.createElement("div")
        departmentCard.classList.add("department-card")
        departmentCard.innerHTML = `
            <div class="department-icon">
                ${department.icon}
            </div>
            <h3 class="department-name">
                ${department.name}
            </h3>
            <p class="department-description">
                ${department.description}
            </p>
            <a href="#" class="department-link">
                View Department
                <i class="fa-solid fa-arrow-right></i>
            </a>
        `;
        departmentContainer.appendChild(departmentCard)
    })
}

departmentSearch.addEventListener("input", function () {
    const searchValue = departmentSearch.value.toLowerCase().trim();

    const filteredDepartments = departments.filter((department) => {
        return department.name.toLowerCase().includes(searchValue)
    })
    displayDepartments(filteredDepartments)
})
getDepartments();

// DOCTOR SECTION SCRIPT 

const doctorContainer = document.getElementById("doctorContainer")
const doctorMessage = document.getElementById("doctorMessage")
const doctorSearch = document.getElementById("doctorSearch")
const doctorDepartmentFilter = document.getElementById("doctorDepartmentFilter")

const doctorsUrl = "http://localhost:3000/doctors"

let doctors = [];

function getDoctors() {
    doctorMessage.textContent = "Loading Doctors"
    fetch(doctorsUrl)
        .then((response) => {
            if (!response.ok) {
                throw new Error("Failed to Fetch the Doctors")
            }
            return response.json();
        })
        .then((data) => {
            doctors = data
            displayDoctors(doctors)
            populateDoctorsDepartments(doctors)
        })
        .catch((error) => {
            console.error(error)
            doctorMessage.textContent = "Unable to Load Doctors, Please Try again Later"
        })
}

function displayDoctors(doctorsList) {
    doctorContainer.textContent = ""
    doctorMessage.textContent = ""

    if (doctorsList.length === 0) {
        doctorMessage.textContent = "No Doctors Found"
    }
    doctorsList.forEach((doctor) => {
        const doctorCard = document.createElement("div")
        doctorCard.classList.add("doctor-card")

        let availabilityText
        let availabilityClass

        if (doctor.available === true) {
            availabilityText = "Available"
            availabilityClass = ""
        }
        else {
            availabilityText = "Currently Unavailable"
            availabilityClass = "unavailable"
        }

        doctorCard.innerHTML = `
            <div class = "doctor-image"> 
                <img src = "${doctor.image}" alt = "${doctor.name}">
            </div>

            <div class = "doctor-content">
                <h3 class="doctor-name">${doctor.name}</h3>
                <p class = "doctor-specialization">${doctor.specialization}</p>
                <div class="doctor-details">
                    <div class = "doctor-detail">
                        <i class= "fa-solid fa-hospital"></i>
                        <span>${doctor.department}</span>
                    </div>

                    <div class = "doctor-detail">
                        <i class= "fa-solid fa-briefcase"></i>
                        <span>${doctor.experince} Years of Experience</span>
                    </div>
                </div>

                <div class="doctor-availability ${availabilityClass}">${availabilityText}</div>

                <a href = "#" class="doctor-link" data-doctor-id="${doctor.id}">
                    View Profile
                    <i class="fa-solid fa-arrow-right"></i>
                </a>
            </div>`
        doctorContainer.appendChild(doctorCard)
    })

}

function populateDoctorsDepartments(doctorsList) {
    doctorDepartmentFilter.innerHTML =
        `<option value="all">All Departments</option>`

    let departmentsName = [];

    doctorsList.forEach((doctor) => {
        if (!departmentsName.includes(doctor.department)) {
            departmentsName.push(doctor.department)
        }
    });
    departmentsName.forEach((departmentsName) => {
        const option = document.createElement("option")
        option.value = departmentsName;
        option.textContent = departmentsName

        doctorDepartmentFilter.appendChild(option)
    })
}

function filterDoctors() {
    const searchValue = doctorSearch.value.toLowerCase().trim()
    const selectedDepartment = doctorDepartmentFilter.value

    const filteredDoctor = doctors.filter((doctor) => {
        const matchSearch = doctor.name.toLowerCase().includes(searchValue)
            || doctor.specialization.toLowerCase().includes(searchValue)

        const matchesDepartment = selectedDepartment === "all" || doctor.department === selectedDepartment
        return (
            matchSearch && matchesDepartment
        )
    })
    displayDoctors(filteredDoctor)
}

doctorSearch.addEventListener("input", function () {
    filterDoctors()
})

doctorDepartmentFilter.addEventListener("change", function () {
    filterDoctors()
})
getDoctors()


// SERVICE JS 

const serviceSearch = document.getElementById("serviceSearch")
const serviceCategoryFilter = document.getElementById("serviceCategoryFilter")
const servicesContainer = document.getElementById("servicesContainer")
const serviceMessage = document.getElementById("serviceMessage")

const servicesUrl = "http://localhost:3000/services"

let services = []

function getServices() {
    serviceMessage.textContent = "Loading Services"
    fetch(servicesUrl)
        .then((response) => {
            if (!response.ok) {
                throw new Error("Fetched to Fail the services")
            }
            return response.json()
        })
        .then((data) => {
            services = data
            displayServices(services)
            populatedServiceCategories(services)
        })
        .catch((error) => {
            console.error(error)
            serviceMessage.textContent = "Unable to Load Services"
        })
}

function displayServices(servicesList) {
    serviceMessage.textContent = ""
    servicesContainer.innerHTML = ""

    if (servicesList.length === 0) {
        serviceMessage.textContent = "No Services Found"
        return
    }
    servicesList.forEach((service) => {
        const serviceCard = document.createElement("div")
        serviceCard.classList.add("service-card")
        serviceCard.innerHTML =

            `<div class="service-icon">
                <i class="${service.icon}"></i>
            </div>
            <h3 class="service-name">${service.name}</h3>
            <span class="service-category">${service.category}</span>
            <p class="service-description">${service.description}</p>
            <a href="" class="service-link" data-service-id="${service.id}">Learn More <i class="fa-solid fa-arrow-right"></a>`
        servicesContainer.appendChild(serviceCard)
    })
}

function populatedServiceCategories(servicesList) {
    serviceCategoryFilter.innerHTML = `
    <option value="all"> All services </option>`
    let categories = []

    servicesList.forEach((service) => {
        if (!categories.includes(service.category)) {
            categories.push(service.category)
        }
    })
    categories.forEach((category) => {
        const option = document.createElement("option")
        option.value = category
        option.textContent = category
        serviceCategoryFilter.appendChild(option)
    })
}

function filterServices() {
    const searchValue = serviceSearch.value.toLowerCase().trim()
    const selectedCategory = serviceCategoryFilter.value
    const filteredServices =
        services.filter((service) => {
            const matchesSearch = service.name.toLowerCase().includes(searchValue) || service.description.toLowerCase().includes(searchValue)
            const matchesCategory = selectedCategory === "all" || service.category === selectedCategory
            return (
                matchesSearch && matchesCategory
            )
        })
    displayServices(filteredServices)

}

serviceSearch.addEventListener("input", function () {
    filterServices();
})
serviceCategoryFilter.addEventListener("change", function () {
    filterServices();
})

getServices()

// FORM INFO 
const appointmentForm = document.getElementById("appointmentForm")

// PATIENT INFO 
const patientName = document.getElementById("patientName")
const patientEmail = document.getElementById("patientEmail")
const patientPhone = document.getElementById("patientPhone")
const patientAge = document.getElementById("patientAge")

// APPOINTMENT INFO 

const appointmentDepartment = document.getElementById("appointmentDepartment")
const appointmentDoctor = document.getElementById("appointmentDoctor")
const appointmentDate = document.getElementById("appointmentDate")
const appointmentTime = document.getElementById("appointmentTime")

// ADDITIONAL INFO 

const appointmentReason = document.getElementById("appointmentReason")
const appointmentMessage = document.getElementById("appointmentMessage")
const resetAppointment = document.getElementById("resetAppointment")

const appointmentsUrl = "http://localhost:3000/appointments"

// APPOINTMENT ERROR ELEMENTS 

const patientNameError = document.getElementById("patientNameError")
const patientEmailError = document.getElementById("patientEmailError")
const patientPhoneError = document.getElementById("patientPhoneError")
const patientAgeError = document.getElementById("patientAgeError")
const appointmentDepartmentError = document.getElementById("appointmentDepartmentError")
const appointmentDoctorError = document.getElementById("appointmentDoctorError")
const appointmentDateError = document.getElementById("appointmentDateError")
const appointmentTimeError = document.getElementById("appointmentTimeError")
const appointmentReasonError = document.getElementById("appointmentReasonError")


function populatedAppointmentDepartments() {
    appointmentDepartment.innerHTML =
        `<option value = ""> Select Department </option>`

    departments.forEach((department) => {
        const option = document.createElement("option")
        option.value = department.name
        option.textContent = department.name
        appointmentDepartment.appendChild(option)
    })

}

function loadAppointmentDepartments() {
    fetch(departmentsUrl)
        .then((response) => {
            if (!response.ok) {
                throw new Error("Failed to Fetch Data")
            }
            return response.json()
        })
        .then((data) => {
            departments = data
            populatedAppointmentDepartments()
        })
        .catch((error) => {
            console.error(error)
        })
}

appointmentDepartment.addEventListener("change", function () {
    const selectedDepartment = appointmentDepartment.value
    appointmentDoctor.innerHTML =
        `<option value = ""> Select Doctor </option>`

    appointmentDoctor.disabled = true
    if (selectedDepartment === "") {
        return
    }
    const filteredDoctors = doctors.filter((doctor) => {
        return (doctor.department === selectedDepartment)
    })

    if (filteredDoctors.length === 0) {
        appointmentDoctor.innerHTML = `<option value = "">No Doctors Available</option>`
        return;
    }
    filteredDoctors.forEach((doctor) => {
        const option = document.createElement("option")
        option.value = doctor.id
        option.textContent = `${doctor.name} - ${doctor.specialization}`
        appointmentDoctor.appendChild(option)
    })
    appointmentDoctor.disabled = false
})

// DATE 

function setMinimumAppointmentDate() {
    const today = new Date()
    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, "0")
    const day = String(today.getDate).padStart(2, "0")
    const minimumDate = `${year}-${month}-${day}`

    appointmentDate.min = minimumDate
}

setMinimumAppointmentDate()

// validation Helper 

function showError(errorElement, message) {
    errorElement.textContent = message
}

// validation Error 

function clearErrors() {
    patientNameError.textContent = ""
    patientEmailError.textContent = ""
    patientPhoneError.textContent = ""
    patientAgeError.textContent = ""
    appointmentDepartmentError.textContent = ""
    appointmentDoctorError.textContent = ""
    appointmentDateError.textContent = ""
    appointmentTimeError.textContent = ""
    appointmentReasonError.textContent = ""
}

// validate Name 

function validatePatientName() {
    const name = patientName.value.trim()
    if (name === "") {
        showError(patientNameError, "Please Enter Your FullName")
        return false;
    }
    if (name.length < 3) {
        showError(patientNameError, "Name must Contain Atleast Three characters")
        return false;
    }
    return true
}

// validate Email

function validatePatientEmail() {
    const email = patientEmail.value.trim()
    if (email === "") {
        showError(patientEmailError, "Please Enter Your Email Address")
        return false
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(email)) {
        showError(patientEmailError, "please Enter a valid email")
        return false
    }
    return true
}

// validate phone number

function validatePatientPhone() {
    const phone = patientPhone.value.trim()
    if (phone === "") {
        showError(patientPhoneError, "Please Enter Your Phone Number")
        return false
    }
    const phonePattern = /^[6-9]\d{9}$/
    if (!phonePattern.test(phone)) {
        showError(patientPhoneError, "Please Enter a valid 10-digit number")
        return false;
    }
    return true
}

// validate age 

function validatePatientAge() {
    const age = patientAge.value.trim()
    if (age === "") {
        showError(patientAgeError, "Please Enter Your Age")
        return false
    }
    const ageNumber = Number(age)
    if (ageNumber < 1 || ageNumber > 120) {
        showError(patientAgeError, "Age Must be between 1 and 120")
        return false
    }
    return true
}

// validate department 

function validateAppointmentDepartment() {
    const department = appointmentDepartment.value
    if (department === "") {
        showError(appointmentDepartmentError, "Please select department")
        return false
    }
    return true
}

// validate doctor 

function validateAppointmentDoctor() {
    const doctor = appointmentDoctor.value
    if (doctor === "") {
        showError(appointmentDoctorError, "Please select a doctor")
        return false
    }
    return true
}

// validate date 

function validateAppointmentDate() {
    const selectedDate = appointmentDate.value
    if (selectedDate === "") {
        showError(appointmentDateError, "please select Appointment Date")
        return false
    }
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const appointmentDateValue = new Date(selectedDate + "T00:00:00")
    if (appointmentDateValue < today) {
        showError(appointmentDateError, "Appointment Date cannot be in the past")
        return false
    }
    return true
}


// validate Time 

function validateAppointmentTime() {
    const time = appointmentTime.value
    if (time === "") {
        showError(appointmentTimeError, "please select an appointment time")
        return false
    }
    return true
}

// validate reason 

function validateAppointmentReason() {
    const reason = appointmentReason.value.trim()
    if (reason === "") {
        showError(appointmentReasonError, "please enter reason for your appointment")
        return false
    }
    if (reason.length < 10) {
        showError(appointmentReasonError, "please provide atleast 10 character")
        return false
    }
    return true
}

// validate complete form 

function validateAppointmentForm() {
    clearErrors()
    const isNameValid = validatePatientName()
    const isEmailValid = validatePatientEmail()
    const isPhoneValid = validatePatientPhone()
    const isAgeValid = validatePatientAge()
    const isDepartmentValid = validateAppointmentDepartment()
    const isDoctorValid = validateAppointmentDoctor()
    const isDateValid = validateAppointmentDate();
    const isTimeValid = validateAppointmentTime();
    const isReasonValid = validateAppointmentReason();

    return (
        isNameValid && isEmailValid && isPhoneValid && isAgeValid && isDepartmentValid && isDoctorValid && isDateValid
        && isTimeValid && isReasonValid
    )
}

// get selected doctors 

function getSelectedDoctor() {
    const selectedDoctorId = appointmentDoctor.value
    const selectedDoctor = doctors.find((doctor) => {
        return String(doctor.id) === String(selectedDoctorId)
    })
    return selectedDoctor
}

// book appointment 

appointmentForm.addEventListener("submit", function (event) {
    event.preventDefault()
    appointmentMessage.className = "appointment-message"
    appointmentMessage.textContent = ""
    const isFormValid = validateAppointmentForm()
    if (!isFormValid) {
        appointmentMessage.className = "appointment-message error"
        appointmentMessage.textContent = "Please Correct the Errors in the Form"
        return
    }
    const selectedDoctor = getSelectedDoctor()
    if (!selectedDoctor) {
        appointmentMessage.className = "appointment-message error"
        appointmentMessage.textContent = "Unable to find the selected Doctor"
        return
    }
    const appointmentData = {
        patientName: patientName.value.trim(),
        patientEmail: patientEmail.value.trim(),
        patientPhone: patientPhone.value.trim(),
        patientAge: Number(patientAge.value),
        department: appointmentDepartment.value,
        doctorId: selectedDoctor.id,
        doctorName: selectedDoctor.name,
        date: appointmentDate.value,
        time: appointmentTime.value,
        reason: appointmentReason.value.trim(),
        status: "Pending",
        createdAt: new Date().toISOString()
    };
    const submitButton = appointmentForm.querySelector(".book-btn")
    submitButton.disabled = true
    submitButton.innerHTML =
        `<i class="fa-solid fa-spinner fa-spin"></i>
    Booking `

    fetch(appointmentsUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(appointmentData)
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error("Failed to Create Appointment")
            }
            return response.json()
        })
        .then((data) => {
            console.log("Appointment Created", data)

            appointmentMessage.className = "appointment-message success"
            appointmentMessage.textContent = "Appointment booked successfully"
            appointmentForm.reset()
            appointmentDoctor.disabled = true;
            setMinimumAppointmentDate()
        })
        .catch((error) => {
            console.error("Application error:", error)
            appointmentMessage.className = "appointment-message error"
            appointmentMessage.textContent = "Unable to book appointment. Please try again Later"
        })
        .finally(() => {
            submitButton.disabled = false
            submitButton.innerHTML =
                `<i class = "fa-solid fa-calendar-check"></i>
        Book Appointment`
        })
})

// Reset  Appointment Form 

resetAppointment.addEventListener("click", function () {
    clearErrors();
    appointmentMessage.className = "appointment-message"
    appointmentMessage.textContent = ""

    appointmentDoctor.innerHTML = `<option value= "">Select Department First</option>`
    appointmentDoctor.disabled = true
    setMinimumAppointmentDate()
})

loadAppointmentDepartments()

// ================================
// Back To Top
// ================================

const backToTop = document.getElementById("backToTop");

// Show / Hide Back To Top Button

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});

// Scroll To Top

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});