function changetheme(){
    if(document.getElementById('theme').getAttribute("href","styles/light.css")=="styles/light.css") {
        document.getElementById('theme').setAttribute("href","styles/dark.css")
        document.getElementById('night').setAttribute("src","styles/light.png")
    }
    else {
        document.getElementById('theme').setAttribute("href","styles/light.css")
        document.getElementById('night').setAttribute("src","styles/night.jpg")
    }
}
try{
    document.getElementById('night').onclick() = changetheme()
}catch(er){}


function openSite(x){
    switch(x){
        case 'kelm': window.open("http://kelm.ftn.uns.ac.rs");break;
        case 'ftn': window.open("http://ftn.uns.ac.rs");break;
        default: break;
    }
    
}

function changeToSerbian(){
    if(document.getElementById('page').getAttribute("title","english") == "english"){
        document.getElementById('headbar_title').innerText = "KELM - Katedra za električna merenja"
        document.getElementById('head_title').innerText = "Web bazirani merno-akvizicioni servis"
        document.getElementById('measuretext').innerText = "Vremenska linija"
        document.getElementById('indicators').innerText = "Indikatori"
        document.getElementById('toohigh').innerText = "Distanca je prevelika (iznad 80 cm)"
        document.getElementById('toolow').innerText = "Distanca je premala (ispod 20 cm)"
        document.getElementById('normal').innerText = "Distanca je normalna (između 20 i 80 cm)"
        document.getElementById('datatext').innerText = "Logovanje podataka"
        document.getElementById('controlstext').innerText = "Kontrole"
        document.getElementById('stattext').innerText = "Statistika podataka"
        document.getElementById('minvalue').innerText = "Minimalna vrednost (cm): "
        document.getElementById('maxvalue').innerText = "Maksimalna vrednost (cm): "
        document.getElementById('stdvalue').innerText = "Standardna devijacija (cm): "
        document.getElementById('avgvalue').innerText = "Srednja vrednost (cm): "
        document.getElementById('numvalue').innerText = "Broj merenja: "
        document.getElementById('applyRate').innerText = "Potvrdi izmene"
        document.getElementById('copyData').innerText = "Preuzmi datalog"
        document.getElementById('sampout').innerText = "Vremenski raspon: "
        document.getElementById('acquireout').innerText = "Stopa akvizicije: "
        document.getElementById('footer_title').innerText = "Fakultet tehničkih nauka, Univerzitet u Novom Sadu"
        document.getElementById('txtAcquisition').setAttribute("placeholder","Unesite brzinu dobijanja podataka u milisekundama")
        document.getElementById('txtSample').setAttribute("placeholder","Unesite broj minuta")
        document.getElementById('page').setAttribute("title","serbian")
    }
}

function changeToEnglish(){
    if(document.getElementById('page').getAttribute("title","serbian") == "serbian"){
        document.getElementById('headbar_title').innerText = "KELM - Department of Electrical Measurements"
        document.getElementById('head_title').innerText = "Web based measurement-acquisition service"
        document.getElementById('measuretext').innerText = "Measurement timeline"
        document.getElementById('indicators').innerText = "Indicators"
        document.getElementById('toohigh').innerText = "Distance too high (over 80 cm):"
        document.getElementById('toolow').innerText = "Distance too low (below 20 cm):"
        document.getElementById('normal').innerText = "Distance normal (between 20 and 80 cm):"
        document.getElementById('datatext').innerText = "Data log"
        document.getElementById('controlstext').innerText = "Controls"
        document.getElementById('stattext').innerText = "Data statistics"
        document.getElementById('minvalue').innerText = "Minimum value (cm): "
        document.getElementById('maxvalue').innerText = "Maximum value (cm): "
        document.getElementById('stdvalue').innerText = "Standard deviation (cm): "
        document.getElementById('avgvalue').innerText = "Average value (cm): "
        document.getElementById('numvalue').innerText = "Number of measurements: "
        document.getElementById('applyRate').innerText = "Apply changes"
        document.getElementById('copyData').innerText = "Download datalog"
        document.getElementById('sampout').innerText = "Time span: "
        document.getElementById('acquireout').innerText = "Acquisition rate: "
        document.getElementById('footer_title').innerText = "Faculty of Technical Science, University of Novi Sad"
        document.getElementById('txtAcquisition').setAttribute("placeholder","Enter the acquisition rate in miliseconds")
        document.getElementById('txtSample').setAttribute("placeholder","Enter the number of minutes")
        document.getElementById('page').setAttribute("title","english")
    }
}
function showSample(){
    var samp = $(document.getElementById('txtSample')).val()
    if(document.getElementById('page').getAttribute("title","serbian") == "serbian"){
        document.getElementById('sampout').innerText = "Vremenski raspon: " +samp+" min"
    }else{
        document.getElementById('sampout').innerText = "Time span: " +samp+" min"
    }
    
}

function showRate(){
    var rate = $(document.getElementById('txtAcquisition')).val()
    if(document.getElementById('page').getAttribute("title","serbian") == "serbian"){
        document.getElementById('acquireout').innerText = "Stopa akvizicije: " +rate+" ms"
    }else{
        document.getElementById('acquireout').innerText = "Acquisition rate: " +rate+" ms"
    }
}
