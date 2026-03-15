// --- THEME TOGGLE ---
const themeToggle = document.querySelectorAll('#themeToggle');
themeToggle.forEach(btn => {
    btn.addEventListener('click', () => {
        const current = document.body.className;
        if(current) document.body.className = '';
        else document.body.classList.add('dark');
        localStorage.setItem('theme', document.body.className || 'light');
    });
});
if(localStorage.getItem('theme') && localStorage.getItem('theme')!=='light'){
    document.body.className = localStorage.getItem('theme');
}

// --- SHOUTBOX ---
let messages = JSON.parse(localStorage.getItem('messages')) || [];
const messageList = document.getElementById('messageList');
const messageInput = document.getElementById('messageInput');

function randomAvatar(){
    const avatars = ["😎","👻","🤖","🐱","🦊","🐵"];
    return avatars[Math.floor(Math.random()*avatars.length)];
}

function renderMessages(filter=""){
    if(!messageList) return;
    messageList.innerHTML='';
    messages.filter(m => m.text.toLowerCase().includes(filter.toLowerCase())).forEach((m,i)=>{
        const div = document.createElement('div');
        div.className='messageCard';
        div.innerHTML = `
            <div><span class="avatar">${m.avatar}</span> ${m.text}</div>
            <div class="actions">
                <span onclick="likeMessage(${i})">👍 ${m.likes}</span>
                <span onclick="copyMessage(${i})">📋</span>
            </div>
        `;
        messageList.appendChild(div);
    });
    document.getElementById('counter').textContent = "Messages: " + messages.length;
    localStorage.setItem('messages', JSON.stringify(messages));
}

function postMessage(){
    const text = messageInput.value.trim();
    if(text){
        messages.push({avatar:randomAvatar(), text, likes:0});
        messageInput.value='';
        renderMessages();
    }
}

function likeMessage(i){ messages[i].likes++; renderMessages(); }
function copyMessage(i){ navigator.clipboard.writeText(messages[i].text); }
function clearMessages(){ if(confirm("Clear all messages?")){ messages=[]; renderMessages(); } }

if(document.getElementById('searchInput')){
    document.getElementById('searchInput').addEventListener('input',(e)=> renderMessages(e.target.value));
}

renderMessages();

// --- FEATURES PAGE ---
function randomTip(){
    const tips = [
        "Click 'Random Idea' in shoutbox!",
        "Try editing a message ✏️",
        "React to messages 👍",
        "Toggle themes 🌙🎨🌈🖤",
        "Use copy 📋 to save a message",
        "Enjoy random avatars 😎👻🤖"
    ];
    document.getElementById("tipText").textContent = tips[Math.floor(Math.random()*tips.length)];
}

function showTopMessages(){
    const topList = document.getElementById("topList");
    if(!topList) return;
    if(!messages.length){ topList.innerHTML="<li>No messages yet!</li>"; return; }
    const top = [...messages].sort((a,b)=>b.likes-a.likes).slice(0,3);
    topList.innerHTML="";
    top.forEach((msg,index)=>{
        const li = document.createElement("li");
        li.textContent=`${msg.avatar} ${msg.text} (👍 ${msg.likes})`;
        if(index===0 && msg.likes>0) li.classList.add("highlight");
        topList.appendChild(li);
    });
}
setInterval(showTopMessages,2000);
showTopMessages();

// --- CHECKLIST ---
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
const checklistContainer = document.getElementById('checklistContainer');
const checklistForm = document.getElementById('checklistForm');

function renderChecklist(){
    if(!checklistContainer) return;
    checklistContainer.innerHTML='';
    tasks.forEach((t,i)=>{
        const li = document.createElement('li');
        li.innerHTML=`<input type="checkbox" ${t.done?'checked':''} onchange="toggleTask(${i})"> ${t.task} <button onclick="deleteTask(${i})">Delete</button>`;
        checklistContainer.appendChild(li);
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function toggleTask(i){ tasks[i].done = !tasks[i].done; renderChecklist(); }
function deleteTask(i){ tasks.splice(i,1); renderChecklist(); }

if(checklistForm){
    checklistForm.addEventListener('submit',e=>{
        e.preventDefault();
        const taskInput = document.getElementById('taskInput');
        if(taskInput.value){ tasks.push({task:taskInput.value, done:false}); taskInput.value=''; renderChecklist(); }
    });
}
renderChecklist();

// --- REMINDER ---
function setReminder(message, delay){ setTimeout(()=> alert("Reminder: "+message), delay); }
setReminder("Check your tasks and messages!", 10000);