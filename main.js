
const data = [{name: "Alice", age: 30}, {name: "Bob", age: 25}, {name: "Charlie", age: 35}];
let up = false;
let editIndex;

function CreateFile() {
    const name = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const newData = {
        name: name,
        age: age
    };
    if (up) {
        data[editIndex] = newData;
        up = false;
        document.getElementById('add').innerText = "Add";
    } else {
        data.push(newData);
    }
    ReadFile();
}

document.getElementById('add').addEventListener('click', CreateFile);

function ReadFile() {
    const table = document.getElementById('table-body');
    let html = '';
    for(let i = 0; i < data.length; i++) {
        html += `
                <tr>
                    <td>${data[i].name}</td>
                    <td>${data[i].age}</td>
                    <td><button id="update" onclick="UpdateFile(${i})">Update</button></td>
                    <td><button id="delete" onclick="DeleteFile(${i})">Delete</button></td>
                </tr>
        `;
    }
    table.innerHTML = html;
}

function UpdateFile(index) {
    document.getElementById('name').value = data[index].name;
    document.getElementById('age').value = data[index].age;
    up = true;
    document.getElementById('add').innerText = "Update";
    editIndex = index;
}

function DeleteFile(index) {
    data.splice(index, 1);
    ReadFile();
}

