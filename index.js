      const taskInput=document.getElementById("taskInput");
        const addBtn=document.getElementById("addBtn");
        const list=document.getElementById("list");
        const STORAGE_KEY="TODO_V2";
        let todos=[];
        let editingId=null;
        const filterBtns=document.querySelectorAll(".filter-btn");
        let currentFilter="all";


        function saveTodos(){
            localStorage.setItem(STORAGE_KEY,JSON.stringify(todos))
        }
        function loadTodos(){
            try {
                const raw=localStorage.getItem(STORAGE_KEY);
                if(!raw)return;
                todos=JSON.parse(raw)
                if(!Array.isArray(todos))todos=[]
            } catch (error) {
                console.error("Error parsing the todos array",error);
                
            }
        }
        function renderTodos(){
            list.innerHTML="";
            let filtered=todos;

            if(currentFilter==="active"){
                filtered=todos.filter(t=>!t.completed)
            }
            else if(currentFilter==="completed"){
                filtered=todos.filter(t=>t.completed)
            }
            else{
                filtered=todos;
            }

            filtered.forEach(todo=>{
                const li=document.createElement("li");
                const span=document.createElement("span");
                span.textContent=todo.text;
                if(todo.completed)span.classList.add("completed")

                const checkbox=document.createElement("input");
                checkbox.type="checkbox";
                checkbox.checked=todo.completed;
                checkbox.addEventListener("change",()=>{
                    todo.completed=checkbox.checked;
                    saveTodos()
                })

                const editBtn=document.createElement("button");
                editBtn.textContent="Edit";
                editBtn.addEventListener("click",()=>{
                    taskInput.value=todo.text;
                    editingId=todo.id;
                    addBtn.textContent="Update Task"
                });
                const delBtn=document.createElement("button");
                delBtn.textContent="Del";
                delBtn.addEventListener("click",()=>{
                    todos=todos.filter(t=>t.id !== todo.id);
                    saveTodos()
                    renderTodos()
                });

                const actions=document.createElement("div");
                actions.className="actions";
                actions.append(editBtn,delBtn);
                li.append(checkbox,span,actions);
                list.appendChild(li)

            });
        }
        function addOrUpdate(){
            const text=taskInput.value.trim();
            if(!text)return
            if(editingId){
                //if we are in editing state
                todos=todos.map(t=> t.id === editingId ? {...t,text}:t)

                editingId=null;
                addBtn.textContent="Add Task"
            }
            else{
                todos.push({
                    id:Date.now(),
                    text,
                    completed:false
                })
            }
            taskInput.value="";
            saveTodos();
            renderTodos()
        }
        addBtn.addEventListener("click",addOrUpdate);

        taskInput.addEventListener("keydown",e=>{
            if(e.key==="Enter"){
                addOrUpdate()
            }
        })

        filterBtns.forEach(btn=>{
            btn.addEventListener("click",()=>{
                filterBtns.forEach(b=>b.classList.remove("active"));
                btn.classList.add("active");
                currentFilter=btn.dataset.filter;
                renderTodos()
            })
        })

        loadTodos()
        renderTodos()
