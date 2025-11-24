const form = document.getElementById("reportForm");
const table = document.getElementById("table");

function loadReports(){
    let data = JSON.parse(localStorage.getItem("reports") || "[]");
    data.forEach(r=>{
        let row = table.insertRow();
        row.insertCell().innerText = r.name;
        row.insertCell().innerText = r.issue;
        row.insertCell().innerText = r.desc;
        row.insertCell().innerText = r.date;
    });
}
loadReports();

form.addEventListener("submit", e=>{
    e.preventDefault();
    let report = {
        name: document.getElementById("name").value,
        issue: document.getElementById("issue").value,
        desc: document.getElementById("desc").value,
        date: document.getElementById("date").value
    };
    let data = JSON.parse(localStorage.getItem("reports") || "[]");
    data.push(report);
    localStorage.setItem("reports", JSON.stringify(data));
    location.reload();
});
