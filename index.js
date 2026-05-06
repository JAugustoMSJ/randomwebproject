function setStudant(studantName, title, description){
    var tbRecord = document.getElementById("tb-profile");
    var rows = tbRecord.rows.length;
    var row = tbRecord.insertRow(rows); 

    // var cellId = row.insertCell(0);
    var cellStudantName = row.insertCell(0);
    var cellTitle = row.insertCell(1);
    var cellDescription = row.insertCell(2);

    // cellId.innerHTML = rows;
    cellStudantName.innerHTML = studantName;
    cellTitle.innerHTML = title;
    cellDescription.innerHTML = description;
}