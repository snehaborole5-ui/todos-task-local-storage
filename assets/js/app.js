const cl = console.log;

const todoList = document.getElementById('todoList');
const todoForm = document.getElementById('todoForm');
const todoItemControl = document.getElementById('todoItem');
const addTodoBtn = document.getElementById('addTodoBtn');
const updateTodoBtn = document.getElementById('updateTodoBtn');

let EDIT_ID = null;

// DB
let todoArr =[ 
    { 
        todoId:'asdf123-123AS-21asd3',
        todoItem:'CSS'
    },
    { 
        todoId:'sdfg-123AS-21asd3',
        todoItem:'JS and ES6'
    },
    { 
        todoId:'zasasd23-123AS-21asd3',
        todoItem:'FLEX'
    },
] 
