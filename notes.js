// Get DOM elements
const noteTitle = document.getElementById('noteTitle');
const noteContent = document.getElementById('noteContent');
const addNoteBtn = document.getElementById('addNoteBtn');
const notesContainer = document.getElementById('notesContainer');

// Load notes from localStorage
let notes = JSON.parse(localStorage.getItem('notes')) || [];

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    displayNotes();
});

// Add note event listener
addNoteBtn.addEventListener('click', addNote);

// Allow Enter key in title field to move to content
noteTitle.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        noteContent.focus();
    }
});

// Function to add a new note
function addNote() {
    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();

    if (!title && !content) {
        alert('Please enter a title or content for your note!');
        return;
    }

    const note = {
        id: Date.now(),
        title: title || 'Untitled Note',
        content: content,
        timestamp: new Date().toLocaleString()
    };

    notes.unshift(note); // Add to beginning of array
    saveNotes();
    displayNotes();

    // Clear input fields
    noteTitle.value = '';
    noteContent.value = '';
    noteTitle.focus();
}

// Function to delete a note
function deleteNote(id) {
    if (confirm('Are you sure you want to delete this note?')) {
        notes = notes.filter(note => note.id !== id);
        saveNotes();
        displayNotes();
    }
}

// Function to save notes to localStorage
function saveNotes() {
    localStorage.setItem('notes', JSON.stringify(notes));
}

// Function to display all notes
function displayNotes() {
    if (notes.length === 0) {
        notesContainer.innerHTML = `
            <div class="empty-state">
                <h2>No notes yet</h2>
                <p>Start by creating your first note above!</p>
            </div>
        `;
        return;
    }

    notesContainer.innerHTML = notes.map(note => `
        <div class="note-card">
            <h3>${escapeHtml(note.title)}</h3>
            <p>${escapeHtml(note.content)}</p>
            <div class="note-meta">
                <span class="note-timestamp">${note.timestamp}</span>
                <button class="btn btn-delete" onclick="deleteNote(${note.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

// Helper function to escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
