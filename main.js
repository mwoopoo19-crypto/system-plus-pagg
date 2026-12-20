var tecnicos=[
{t:"TÉCNICO EN SOPORTE SISTEMAS E INFORMÁTICA",img:"https://images.unsplash.com/photo-1518770660439-4636190af475?w=800",cont:["Herramientas ofimáticas","Excel avanzado","Mantenimiento y Redes","Fundamentos de programación","Aplicaciones Web","Aplicaciones Móviles"]},
{t:"TÉCNICO EN AUXILIAR EN EDUCACIÓN PARA LA PRIMERA INFANCIA",img:"https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800",cont:["Herramientas ofimáticas","Competencias básicas en Salud para la Primera Infancia","Emprendimiento","Herramientas para generación de contenido educativo","Herramientas Personales y ética para el cuidado infantil","Competencias transversales"]},
{t:"TÉCNICO EN AUXILIAR ADMINISTRATIVO",img:"https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800",cont:["Herramientas ofimáticas","Excel avanzado","Consolidación empresarial","Gestión Contable y Financiera","Mercadeo","Gestión Documental"]},
{t:"TÉCNICO EN AUXILIAR CONTABLE Y FINANCIERO",img:"https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=800",cont:["Herramientas ofimáticas","Excel avanzado","Gestión contable","Gestión financiera I y II","Desarrollo integral"]},
{t:"TÉCNICO EN SECRETARIADO DE GERENCIA",img:"https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800",cont:["Herramientas ofimáticas","Excel avanzado","Emprendimiento","Gestión Documental","Procesos Contables","Habilidades Sociales"]}
];
var htmlTec="";
for(var i=0;i<tecnicos.length;i++){var x=tecnicos[i];var lis="";for(var j=0;j<x.cont.length;j++){lis+="<li>"+x.cont[j]+"</li>";} htmlTec+='<div class="card"><div class="thumb"><img src="'+x.img+'"><span class="badge">TÉCNICO LABORAL</span></div><div class="pad"><h3>'+x.t+'</h3><ul>'+lis+'</ul><div class="ia">*Incluye Módulo de Inteligencia Artificial aplicada</div><p style="font-size:13px;margin-top:8px;color:#64748b">📞 3136450473 / 602-8323097<br>✉ info@systemplus.tech</p><button class="btn" style="width:100%;margin-top:10px" onclick="abrirModal('+i+')">Ver contenido</button><button class="btn btn-ghost" style="width:100%;margin-top:8px" onclick="wa(\'Me interesa '+x.t+'\')">Inscribirme por WhatsApp</button></div></div>';}
document.getElementById('gridTecnicos').innerHTML=htmlTec;

function filtrarCat(cat,btn){document.querySelectorAll('#catTabs button').forEach(function(b){b.classList.remove('active')});if(btn)btn.classList.add('active');['tecnicos','libres','diplomado','salud','packs'].forEach(function(id){var s=document.getElementById(id);if(!s)return;if(cat==='todo'||cat===id){s.style.display='block';s.classList.add('reveal')}else{s.style.display='none'}});if(cat!=='todo'){var el=document.getElementById(cat);if(el)el.scrollIntoView({behavior:'smooth'});}}
function irA(id){filtrarCat(id,null);var el=document.getElementById(id);if(el)el.scrollIntoView({behavior:'smooth'});var btns=document.querySelectorAll('#catTabs button');btns.forEach(function(b){if(b.textContent.toLowerCase().includes(id.slice(0,4)))b.classList.add('active')});}

function abrirModal(i){var x=tecnicos[i];document.getElementById('mTitulo').innerText=x.t;document.getElementById('mTexto').innerText="Contenido:\n• "+x.cont.join("\n• ")+"\n\n✔ Incluye Módulo de Inteligencia Artificial aplicada\n📞 3136450473 / 602-8323097";document.getElementById('mBtn').onclick=function(){wa('Me interesa '+x.t)};document.getElementById('modal').style.display='flex';}
function cerrarModal(){document.getElementById('modal').style.display='none';}
function wa(m){window.open('https://wa.me/573136450473?text='+encodeURIComponent('Hola System Plus Popayán, '+m),'_blank');}
function toggleMenu(){var m=document.getElementById('mmenu');m.style.display=(m.style.display==='block'?'none':'block');}
function cerrar(){document.getElementById('mmenu').style.display='none';}
function enviar(e){e.preventDefault();wa('Soy '+document.getElementById('nombre').value+' (Cel: '+document.getElementById('celular').value+') y me interesa '+document.getElementById('prog').value);}
document.getElementById('modal').addEventListener('click',function(e){if(e.target.id==='modal')cerrarModal();});
