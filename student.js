document.addEventListener("DOMContentLoaded", function() {
    const mainForm = document.getElementById("mainForm");
    const recordForm = document.getElementById("recordForm");

     });
    mainForm.addEventListener("submit", function(e) {
        const name = document.getElementById("name").value;
        if (name.length < 4) {
            alert("! Please collect the mistakes done in the names field (too short).");
            e.preventDefault(); 
        }
    });

    
    recordForm.addEventListener("submit", function(e) {
        e.preventDefault();
        const age = document.getElementById("age").value;
        const game = document.getElementById("game").value;
        const district = document.getElementById("district").value;
        const province = document.getElementById("province").value;

        
        if (age === "" || age <= 0 || game === "" || district === "" || province === "") {
            alert("POOR DATA! Please fill all details correctly to fulfill the records.");
        } else {
            alert("Fullfilled!");
            recordForm.reset();
        }
    });
