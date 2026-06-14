const EXTRA=40;

async function load(){

const data=
await fetch("/api/timetable")
.then(r=>r.json());

const arrivals=
data.departures.map(time=>{

const [h,m]=time.split(":");

const d=new Date();

d.setHours(
Number(h),
Number(m)+EXTRA,
0,
0
);

return d;

});

const list=
document.getElementById(
"list"
);

list.innerHTML="";

arrivals.forEach(t=>{

const li=
document.createElement(
"li"
);

li.textContent=
t.toLocaleTimeString(
[],
{
hour:"2-digit",
minute:"2-digit"
}
);

list.appendChild(li);

});

function refresh(){

const now=
new Date();

const next=
arrivals.find(
t=>t>now
);

if(!next){

document.getElementById(
"next"
).innerHTML=
"No more trains";

return;

}

const diff=
Math.floor(
(next-now)/1000
);

const mins=
Math.floor(
diff/60
);

const secs=
diff%60;

document.getElementById(
"next"
).innerHTML=
`
${next.toLocaleTimeString([],{
hour:"2-digit",
minute:"2-digit"
})}

<br>

Arrives in

${mins}m ${secs}s
`;

}

refresh();

setInterval(
refresh,
1000
);

}

load();

setInterval(
load,
60000);