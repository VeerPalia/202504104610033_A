function validateSelection() {
    const electives = document.getElementsByName("elective");
    let selected = false;

    for (let i = 0; i < electives.length; i++) {
        if (electives[i].checked) {
            selected = true;
            document.getElementById("message").innerText =
                "Elective selected successfully!";
            document.getElementById("message").style.color = "green";
        }
    }

    if (!selected) {
        document.getElementById("message").innerText =
            "Please select one elective subject.";
        document.getElementById("message").style.color = "red";
    }

    return false; 
}