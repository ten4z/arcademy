"use strict"

// register the application module
b4w.register("analog_time_clock_3d", function(exports, require) {



// import modules used by the app
var m_app       = require("app");
var m_cfg       = require("config");
var m_data      = require("data");
var m_preloader = require("preloader");
var m_ver       = require("version");




// detect application mode
var DEBUG = (m_ver.type() == "DEBUG");

// automatically detect assets path
var APP_ASSETS_PATH = m_cfg.get_assets_path("analog_time_clock_3d");

/**
 * export the method to initialize the app (called at the bottom of this file)
 */
exports.init = function() {
    m_app.init({
        canvas_container_id: "main_canvas_container",
        callback: init_cb,
        show_fps: DEBUG,
        console_verbose: DEBUG,
        autoresize: true
    });
}

/**
 * callback executed when the app is initialized 
 */
function init_cb(canvas_elem, success) {

    if (!success) {
        console.log("b4w init failure");
        return;
    }

    m_preloader.create_preloader();

    // ignore right-click on the canvas element
    canvas_elem.oncontextmenu = function(e) {
        e.preventDefault();
        e.stopPropagation();
        return false;
    };

    load();
}

/**
 * load the scene data
 */
function load() {
    m_data.load(APP_ASSETS_PATH + "analog_time_clock_3d.json", load_cb, preloader_cb);
}

/**
 * update the app's preloader
 */
function preloader_cb(percentage) {
    m_preloader.update_preloader(percentage);
}





// 1. Executa IMEDIATAMENTE ao abrir a página (sincroniza no segundo exato que iniciar)
/*
atualizar_relogio();
*/
// 2. Continua atualizando a cada 100 milissegundos
setInterval(atualizar_relogio, 100);

/**
 * callback executed when the scene data is loaded
 */
function load_cb(data_id, success) {

    if (!success) {
        console.log("b4w load failure");
        return;
    }

    

    

    m_app.enable_camera_controls();

    // place your code here
    console.log("Time Clock Starting...");
    
    

}


});

function atualizar_relogio() {

    var m_scenes = b4w.require("scenes");
    var m_trans = b4w.require("transform"); 

    // Pega a referência dos 3 objetos na cena
    var p_hora = m_scenes.get_object_by_name("Ponteiro_Horas");
    var p_minuto = m_scenes.get_object_by_name("Ponteiro_Minutos");
    var p_segundo = m_scenes.get_object_by_name("Ponteiro_Segundos");


    var agora = new Date();
    var segundos = agora.getSeconds();
    var minutos = agora.getMinutes();
    var horas = agora.getHours() % 12;

    // Converte o tempo exato em radianos (o sinal de menos gira no sentido horário)
    var rad_segundo = -(segundos * 6) * (Math.PI / 180);
    var rad_minuto  = -((minutos * 6) + (segundos * 0.1)) * (Math.PI / 180);
    var rad_hora    = -((horas * 30) + (minutos * 0.5) + (segundos/120)) * (Math.PI / 180);
    
    console.log("---Debug---");
    console.log(p_segundo);
    console.log(p_minuto);
    console.log(p_hora);
    console.log("------");
    // Aplica a rotação imediata no eixo Z (se o seu relógio girar em Y, troque set_rotation_euler_v por [0, rad_..., 0])
    m_trans.set_rotation_euler(p_segundo, 0, 0, rad_segundo);
    m_trans.set_rotation_euler(p_minuto,  0, 0, rad_minuto);
    m_trans.set_rotation_euler(p_hora,    0, 0, rad_hora);
}



// import the app module and start the app by calling the init method
b4w.require("analog_time_clock_3d").init();



// 1. Executa IMEDIATAMENTE ao abrir a página (sincroniza no segundo exato que iniciar)
atualizar_relogio();

// 2. Continua atualizando a cada 100 milissegundos
setInterval(atualizar_relogio, 100);