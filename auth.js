function loadYear(){const el=document.getElementById('year');if(el)el.textContent=new Date().getFullYear();}

function getUsers(){try{return JSON.parse(localStorage.getItem('fs_users')||'{}')}catch(e){return {}}}
function saveUsers(u){localStorage.setItem('fs_users',JSON.stringify(u))}

document.addEventListener('DOMContentLoaded',()=>{
  loadYear();

  const reg = document.getElementById('register-form');
  if(reg){
    reg.addEventListener('submit',e=>{
      e.preventDefault();
      const name = reg.fullname.value.trim();
      const email = reg.email.value.trim().toLowerCase();
      const password = reg.password.value;
      const confirm = reg.confirm.value;
      if(password.length < 6){alert('Password must be at least 6 characters');return}
      if(password !== confirm){alert('Passwords do not match');return}
      const users = getUsers();
      if(users[email]){alert('An account with that email already exists');return}
      users[email] = {name,email,password};
      saveUsers(users);
      alert('Account created — you can now log in');
      window.location.href = 'login.html';
    });
  }

  const login = document.getElementById('login-form');
  if(login){
    login.addEventListener('submit',e=>{
      e.preventDefault();
      const email = login.email.value.trim().toLowerCase();
      const password = login.password.value;
      const users = getUsers();
      if(!users[email] || users[email].password !== password){alert('Invalid credentials');return}
      localStorage.setItem('fs_session', JSON.stringify({email, name:users[email].name}));
      alert('Signed in successfully');
      window.location.href = 'index.html';
    });
  }
});
