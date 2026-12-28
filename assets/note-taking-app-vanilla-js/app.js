const noteListDiv = document.querySelector('.note-list');
let noteID = 1;
function Note(id, title, content){
    this.id = id;
    this.title = title;
    this.content = content;
}

// all eventlisteners
function eventListeners(){
    document.addEventListener('DOMContentLoaded', displayNotes);
    document.getElementById('add-note-btn').addEventListener('click', addNewNote);
    noteListDiv.addEventListener('click', deleteNote);
    document.getElementById('delete-all-btn').addEventListener('click', deleteAllNotes);
    document.getElementById('print-btn').addEventListener('click',printNotes);
}

eventListeners();

// get items form storage
function getDataFromStorage(){
    return localStorage.getItem('notes') ? JSON.parse(localStorage.getItem('notes')) : [];
}

// add a new note in the list
function addNewNote(){
    const noteTitle = document.getElementById('note-title'),
          noteContent = document.getElementById('note-content');
    if(validateInput(noteTitle, noteContent)){
        let notes = getDataFromStorage();
        let noteItem = new Note(noteID, noteTitle.value, noteContent.value);
        noteID++;
        notes.push(noteItem);
        createNote(noteItem);
        // saving in the local storage
        localStorage.setItem('notes', JSON.stringify(notes));
        noteTitle.value = "";
        noteContent.value = "";
    }
    checkIfNoteIsEmpty();
}

// input validation
function validateInput(title, content){
    if(title.value !== "" && content.value !== ""){
        return true;
    } else {
        if(title.value === "") title.classList.add('warning');
        if(content.value === "") content.classList.add('warning');
    }
    setTimeout(() => {
        title.classList.remove('warning');
        content.classList.remove('warning');
    }, 1500);
}

// create a new note div
function createNote(noteItem){
    const div = document.createElement('div');
    div.classList.add('note-item');
    div.setAttribute('data-id', noteItem.id);
    div.innerHTML = `
        <h3></h3>
        <p></p>
        <button type = "button" class = "btn delete-note-btn">
        <span><i class = "fas fa-trash"></i></span>
        Remove
        </button>
    `;
    // textContent, so that HTML typed into a note is shown as text and never runs
    div.querySelector('h3').textContent = noteItem.title;
    div.querySelector('p').textContent = noteItem.content;
    noteListDiv.appendChild(div);
}


// display all the notes form the local storage
function displayNotes(){
    let notes = getDataFromStorage();
    if(notes.length > 0){
        noteID = notes[notes.length - 1].id;
        noteID++;
    } else {
        noteID = 1;
    }
    notes.forEach(item => {
        createNote(item);
    });
    checkIfNoteIsEmpty();
}

// delete a note 
function deleteNote(e){
    if(e.target.classList.contains('delete-note-btn')){
        //console.log(e.target.parentElement);
        e.target.parentElement.remove(); // removing from DOM
        let divID = e.target.parentElement.dataset.id;
        let notes = getDataFromStorage();
        let newNotesList = notes.filter(item => {
            return item.id !== parseInt(divID);
        });
        localStorage.setItem('notes', JSON.stringify(newNotesList));
    }
    checkIfNoteIsEmpty();
}

// delete all notes
function deleteAllNotes(){
    localStorage.removeItem('notes');
    let noteList = document.querySelectorAll('.note-item');
    if(noteList.length > 0){
        noteList.forEach(item => {
            noteListDiv.removeChild(item);
        });
    }
    noteID = 1; // resetting noteID to 1
    checkIfNoteIsEmpty();
}

function checkIfNoteIsEmpty(){
    if(noteListDiv.innerHTML.trim()===""){
        document.getElementById('delete-all-btn').disabled=true;
        document.getElementById('print-btn').disabled=true;
    } else {
        document.getElementById('delete-all-btn').disabled=false;
        document.getElementById('print-btn').disabled=false;
    }
}

function printNotes(){
    let divContents = noteListDiv.innerHTML;
    const a = window.open('', '', 'height=500, width=500');
    a.document.write('<html>');
    a.document.write('<link rel="stylesheet" href="/assets/note-taking-app-vanilla-js/style.css" type="text/css" />')
    a.document.write('<body class="print">');
    a.document.write(divContents);
    a.document.write('</body></html>');
    a.focus();
    setTimeout(function(){a.print();},1000);
    a.document.close();
}