"use strict";
const root=document.documentElement,toggle=document.querySelector("#theme-toggle");
function theme(dark){root.dataset.theme=dark?"dark":"light";toggle.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");toggle.textContent=dark?"☼":"☾";}
let saved;try{saved=localStorage.getItem("vishnu-theme")}catch(e){}
theme(saved?saved==="dark":false);
toggle.addEventListener("click",()=>{const dark=root.dataset.theme!=="dark";theme(dark);try{localStorage.setItem("vishnu-theme",dark?"dark":"light")}catch(e){}});
const form=document.querySelector("#contact-form"),submit=document.querySelector("#form-submit-btn"),status=document.querySelector("#form-status");
form.addEventListener("submit",async e=>{e.preventDefault();if(!form.reportValidity())return;submit.disabled=true;status.textContent="Sending…";try{const response=await fetch(form.action,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(Object.fromEntries(new FormData(form)))});if(!response.ok)throw new Error("Submission failed");status.textContent="Message sent. Thank you.";form.reset()}catch(e){status.textContent="Message not sent. Your draft is still here; try again or email me."}finally{submit.disabled=false}});
