fetch("data/objects.json")
.then(res => res.json())
.then(data => {

let html = "<table border='1'>";

html += "<tr><th>Name</th><th>Type</th><th>RA</th><th>Dec</th><th>Mag</th></tr>";

data.forEach(obj => {

html += `
<tr>
<td>${obj.name}</td>
<td>${obj.type}</td>
<td>${obj.ra}</td>
<td>${obj.dec}</td>
<td>${obj.mag}</td>
</tr>
`;

});

html += "</table>";

document.getElementById("db").innerHTML = html;

});

