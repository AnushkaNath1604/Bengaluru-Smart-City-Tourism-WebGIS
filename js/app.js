/*
 * Bengaluru Smart City & Tourism WebGIS
 * Single-file JavaScript application: config, Leaflet, data layers,
 * symbology, popups, layer controls, charts, legend, search and GeoTIFF.
 * Data paths are resolved from the repository's ORGANIZATION_MANIFEST.csv.
 */
(() => {
  "use strict";

  // 1) CONFIGURATION
  const CONFIG = {
    owner: "AnushkaNath1604",
    repo: "Bengaluru-Smart-City-Tourism-WebGIS",
    branch: "main",
    rawRoot: "https://raw.githubusercontent.com/AnushkaNath1604/Bengaluru-Smart-City-Tourism-WebGIS/main/data/organized/",
    manifest: "10_DOCUMENTATION/ORGANIZATION_MANIFEST.csv",
    center: [12.9716, 77.5946],
    zoom: 11,
    maxZoom: 19,
    concurrentParts: 4,
    popupFields: 9,
    rasterResolution: 128,
    osmTiles: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    osmAttribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>'
  };

  // 2) NAVY THEME / MAP SYMBOLS
  const C = {
    cyan: "#27d5e8", boundary: "#56d8e9", ward: "#8ba8bd",
    primary: "#ff687d", secondary: "#ffa34d", tertiary: "#f4d45c",
    road: "#f4c45b", bus: "#26b9ef", busStop: "#27d4e5",
    metro: "#c17bff", rail: "#ff667c", access: "#35c9b5",
    gap: "#fb7185", hospital: "#ff647c", school: "#4ba9ff",
    college: "#65c1ff", police: "#8d9bff", healthcare: "#ef8fb9",
    tourism: "#ffad4f", scenario: "#9b8cff", population: "#e8bb4c",
    walking: "#72d7a4"
  };

  // 3) CURATED LAYER CATALOGUE. Only approved project outputs are listed.
  // Part directories are discovered automatically from the manifest.
  const DEFINITIONS = [
    { id:"city", group:"Boundaries", title:"Bengaluru City Boundary", kind:"vector", color:C.boundary, defaultOn:true,
      match:p=>p.endsWith("01_BOUNDARIES/GEOJSON/Bengaluru_City_Boundary__117fdd3c.geojson") },
    { id:"wards", group:"Boundaries", title:"Ward Boundaries (369)", kind:"vector", color:C.ward, fill:true, defaultOn:false,
      match:p=>p.endsWith("01_BOUNDARIES/GEOJSON/Ward_Boundaries_369__c928b954.geojson") },

    { id:"allRoads", group:"Transportation", title:"Clean Road Network — all classes", kind:"vector", color:C.road, weight:1.15, defaultOn:false,
      match:p=>p.includes("02_TRANSPORTATION/GEOJSON/Road_Network_Clean__ad3dced3_PARTS/") },
    { id:"primaryRoads", group:"Transportation", title:"Primary Roads (Clean)", kind:"vector", color:C.primary, weight:3, defaultOn:true,
      match:p=>p.endsWith("02_TRANSPORTATION/GEOJSON/Primary_Roads_Clean__36292a11.geojson") },
    { id:"secondaryRoads", group:"Transportation", title:"Secondary Roads (Clean)", kind:"vector", color:C.secondary, weight:2.1, defaultOn:true,
      match:p=>p.endsWith("02_TRANSPORTATION/GEOJSON/Secondary_Roads_Clean__c7078c17.geojson") },
    { id:"tertiaryRoads", group:"Transportation", title:"Tertiary Roads (Clean)", kind:"vector", color:C.tertiary, weight:1.45, defaultOn:true,
      match:p=>p.endsWith("02_TRANSPORTATION/GEOJSON/Tertiary_Roads_Clean__b9113a30.geojson") },
    { id:"bmtcRoutes", group:"Transportation", title:"BMTC Bus Routes", kind:"vector", color:C.bus, weight:2.4, defaultOn:false,
      match:p=>p.includes("02_TRANSPORTATION/GEOJSON/BMTC_Bus_Routes__d301a125_PARTS/") },
    { id:"busStops", group:"Transportation", title:"Bus Stops (Clean)", kind:"vector", color:C.busStop, point:true, defaultOn:true, kpi:"busStops",
      match:p=>p.endsWith("02_TRANSPORTATION/GEOJSON/Bus_Stops_Clean__1e652128.geojson") },
    { id:"metroLines", group:"Transportation", title:"Metro Lines (Clean)", kind:"vector", color:C.metro, weight:3, defaultOn:false,
      match:p=>p.endsWith("02_TRANSPORTATION/GEOJSON/Metro_Lines_Clean__5b317750.geojson") },
    { id:"metroStations", group:"Transportation", title:"Metro Stations (Clean)", kind:"vector", color:C.metro, point:true, defaultOn:true, kpi:"metro",
      match:p=>p.endsWith("02_TRANSPORTATION/GEOJSON/Metro_Stations_Clean__3a211619.geojson") },
    { id:"railStations", group:"Transportation", title:"Railway Stations (Clean)", kind:"vector", color:C.rail, point:true, defaultOn:false,
      match:p=>p.endsWith("02_TRANSPORTATION/GEOJSON/Railway_Stations_Clean__331d60ef.geojson") },
    { id:"walking", group:"Transportation", title:"Walking Network Junctions", kind:"vector", color:C.walking, point:true, defaultOn:false,
      match:p=>p.includes("02_TRANSPORTATION/GEOJSON/Bengaluru_Walking_Network_Junctions__0e9ca194_PARTS/") },

    { id:"busCov400", group:"Accessibility", title:"Bus Coverage — 400 m", kind:"vector", color:C.access, fill:true, defaultOn:false,
      match:p=>p.endsWith("03_ACCESSIBILITY/GEOJSON/Bus_Coverage_400m__676df034.geojson") },
    { id:"busCov800", group:"Accessibility", title:"Bus Coverage — 800 m", kind:"vector", color:"#54a9cf", fill:true, defaultOn:false,
      match:p=>p.endsWith("03_ACCESSIBILITY/GEOJSON/Bus_Coverage_800m__2e2d1083.geojson") },
    { id:"service400", group:"Accessibility", title:"Bus Stop Service Area — 400 m", kind:"vector", color:C.access, fill:true, defaultOn:false,
      match:p=>p.endsWith("02_TRANSPORTATION/GEOJSON/Bus_Stop_ServiceArea_400m__81512ccd.geojson") },
    { id:"service800", group:"Accessibility", title:"Bus Stop Service Area — 800 m", kind:"vector", color:"#58a9d4", fill:true, defaultOn:false,
      match:p=>p.endsWith("02_TRANSPORTATION/GEOJSON/Bus_Stop_ServiceArea_800m__b26c0223.geojson") },
    { id:"ward400", group:"Accessibility", title:"Ward Accessibility — 400 m", kind:"vector", color:C.access, fill:true, choropleth:true, defaultOn:false,
      match:p=>p.endsWith("03_ACCESSIBILITY/GEOJSON/Ward_Accessibility_400m.geojson") },
    { id:"ward800", group:"Accessibility", title:"Ward Accessibility — 800 m", kind:"vector", color:"#39a8d8", fill:true, choropleth:true, defaultOn:false,
      match:p=>p.endsWith("03_ACCESSIBILITY/GEOJSON/Ward_Accessibility_800m.geojson") },
    { id:"multimodal", group:"Accessibility", title:"Ward Multimodal Accessibility", kind:"vector", color:"#7d8df2", fill:true, choropleth:true, defaultOn:false,
      match:p=>p.endsWith("03_ACCESSIBILITY/GEOJSON/Ward_Multimodal_Accessibility.geojson") },
    { id:"transitGap", group:"Accessibility", title:"Ward Transit Gap", kind:"vector", color:C.gap, fill:true, choropleth:true, defaultOn:false,
      match:p=>p.endsWith("03_ACCESSIBILITY/GEOJSON/Ward_Transit_Gap.geojson") },
    { id:"gtfsRoutes", group:"Accessibility", title:"GTFS Route Shapes", kind:"vector", color:"#5bc5ef", weight:1.8, defaultOn:false,
      match:p=>p.includes("03_ACCESSIBILITY/GEOJSON/routes__7d91e4f0_PARTS/") },
    { id:"gtfsStops", group:"Accessibility", title:"GTFS Stops", kind:"vector", color:"#62d8f0", point:true, defaultOn:false,
      match:p=>p.includes("03_ACCESSIBILITY/GEOJSON/stops__4651092e_PARTS/") },

    { id:"hospitals", group:"Facilities", title:"Hospitals (Clean)", kind:"vector", color:C.hospital, point:true, defaultOn:true, kpi:"hospitals",
      match:p=>p.endsWith("04_FACILITIES/GEOJSON/Hospitals_Clean__07148862.geojson") },
    { id:"schools", group:"Facilities", title:"Schools (Clean)", kind:"vector", color:C.school, point:true, defaultOn:true, kpi:"schools",
      match:p=>p.endsWith("04_FACILITIES/GEOJSON/Schools_Clean__8e121c5e.geojson") },
    { id:"colleges", group:"Facilities", title:"Colleges (Clean)", kind:"vector", color:C.college, point:true, defaultOn:false,
      match:p=>p.endsWith("04_FACILITIES/GEOJSON/Colleges_Clean__12bd5998.geojson") },
    { id:"police", group:"Facilities", title:"Police Stations", kind:"vector", color:C.police, point:true, defaultOn:false,
      match:p=>p.endsWith("04_FACILITIES/GEOJSON/POLICE_STATIONS_C__bb8fc900.geojson") },
    { id:"healthcare", group:"Facilities", title:"Healthcare Facilities (Combined)", kind:"vector", color:C.healthcare, point:true, defaultOn:false,
      match:p=>p.endsWith("04_FACILITIES/GEOJSON/HEALTHCARE_Clip__8b2ef544.geojson") },

    { id:"wardPopulation", group:"Demographics", title:"Ward Population 2025", kind:"vector", color:C.population, fill:true, choropleth:true, defaultOn:false,
      match:p=>p.endsWith("05_DEMOGRAPHICS/GEOJSON/Ward_Population_2025_Final.geojson") },
    { id:"worldPop", group:"Demographics", title:"WorldPop 2025 — Bengaluru clipped", kind:"raster", defaultOn:false,
      match:p=>p.endsWith("05_DEMOGRAPHICS/GEOTIFF/WorldPop_2025_Bengaluru_Nearest.tif") },
    { id:"worldPop400", group:"Demographics", title:"WorldPop Accessible — 400 m", kind:"raster", defaultOn:false,
      match:p=>p.endsWith("05_DEMOGRAPHICS/GEOTIFF/WorldPop_Accessible_400m__ecfdd96a.tif") },
    { id:"worldPop800", group:"Demographics", title:"WorldPop Accessible — 800 m", kind:"raster", defaultOn:false,
      match:p=>p.endsWith("05_DEMOGRAPHICS/GEOTIFF/WorldPop_Accessible_800m__bdfbdf86.tif") },

    { id:"tourism", group:"Tourism", title:"Tourist Attractions (Clean)", kind:"vector", color:C.tourism, point:true, defaultOn:true, kpi:"tourism",
      match:p=>p.endsWith("06_TOURISM/GEOJSON/Tourist_Spots_Clean__4c0de3cf.geojson") },

    { id:"priorityWards", group:"Scenario Analysis", title:"Final Priority Transit Wards", kind:"vector", color:"#ff9a63", fill:true, choropleth:true, defaultOn:false,
      match:p=>p.endsWith("07_SCENARIO_ANALYSIS/GEOJSON/Final_Priority_Transit_Wards__1a44589b.geojson") },
    { id:"scenarioCoverage", group:"Scenario Analysis", title:"Scenario Coverage — 400 m", kind:"vector", color:"#49bfa5", fill:true, defaultOn:false,
      match:p=>p.endsWith("07_SCENARIO_ANALYSIS/GEOJSON/Scenario_Coverage_400m.geojson") },
    { id:"scenarioPoints", group:"Scenario Analysis", title:"Hypothetical Transit Points", kind:"vector", color:"#e8bd57", point:true, defaultOn:false,
      match:p=>p.endsWith("07_SCENARIO_ANALYSIS/GEOJSON/Scenario_Hypothetical_Transit_Points.geojson") },
    { id:"scenarioService", group:"Scenario Analysis", title:"Scenario Service Area — 400 m", kind:"vector", color:"#71c9b3", fill:true, defaultOn:false,
      match:p=>p.endsWith("07_SCENARIO_ANALYSIS/GEOJSON/Scenario_ServiceArea_400m.geojson") },
    { id:"scenarioTotal", group:"Scenario Analysis", title:"Scenario Total Coverage — 400 m", kind:"vector", color:"#3b9dcb", fill:true, defaultOn:false,
      match:p=>p.endsWith("07_SCENARIO_ANALYSIS/GEOJSON/Scenario_Total_Coverage_400m.geojson") },
    { id:"veryHighWards", group:"Scenario Analysis", title:"Very High Priority Wards", kind:"vector", color:"#ec786f", fill:true, defaultOn:false,
      match:p=>p.endsWith("07_SCENARIO_ANALYSIS/GEOJSON/Scenario_VeryHigh_Wards.geojson") },
    { id:"wardScenario", group:"Scenario Analysis", title:"Ward Scenario Accessibility — 400 m", kind:"vector", color:C.scenario, fill:true, choropleth:true, defaultOn:false,
      match:p=>p.endsWith("07_SCENARIO_ANALYSIS/GEOJSON/Ward_Scenario_Accessibility_400m.geojson") },
    { id:"scenarioRaster", group:"Scenario Analysis", title:"WorldPop Scenario Accessible — 400 m", kind:"raster", defaultOn:false,
      match:p=>p.endsWith("07_SCENARIO_ANALYSIS/GEOTIFF/WorldPop_Scenario_Accessible_400m.tif") }
  ];

  const GROUPS = [
    { name:"Boundaries", icon:"⌂", accent:C.boundary },
    { name:"Transportation", icon:"▣", accent:C.bus },
    { name:"Accessibility", icon:"⌁", accent:C.access },
    { name:"Facilities", icon:"✚", accent:C.hospital },
    { name:"Demographics", icon:"◉", accent:C.population },
    { name:"Tourism", icon:"⌖", accent:C.tourism },
    { name:"Scenario Analysis", icon:"▥", accent:C.scenario }
  ];

  // 4) APPLICATION STATE
  const state = { manifest:[], map:null, renderer:null, osm:null, layers:new Map(), charts:{facilities:null,mix:null}, cityBounds:null, searchIndex:[] };
  const $ = id => document.getElementById(id);

  // 5) HELPERS AND MANIFEST CSV PARSER
  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  }
  function normPath(path) { return String(path || "").replace(/\\/g,"/").replace(/^\/+/,""); }
  function fileUrl(path) { return CONFIG.rawRoot + normPath(path).split("/").map(encodeURIComponent).join("/"); }
  function num(value) { return Number.isFinite(Number(value)) ? Number(value).toLocaleString("en-IN") : "—"; }
  function status(message, ready=false) {
    $("connectionStatus").textContent = message;
    document.querySelector(".status-dot")?.classList.toggle("ready", ready);
  }
  function message(text, error=false) {
    $("dataMessages").innerHTML = `<span class="message-dot"></span>${esc(text)}`;
    $("dataMessages").classList.toggle("error-inline", error);
  }
  function parseCSV(text) {
    const rows=[]; let row=[]; let cell=""; let quoted=false;
    text = text.replace(/^\uFEFF/,"");
    for (let i=0;i<text.length;i++) {
      const ch=text[i];
      if (ch==='"') { if (quoted && text[i+1]==='"') { cell+='"'; i++; } else quoted=!quoted; }
      else if (ch==="," && !quoted) { row.push(cell); cell=""; }
      else if ((ch==="\n" || ch==="\r") && !quoted) {
        if (ch==="\r" && text[i+1]==="\n") i++;
        row.push(cell); cell=""; if (row.some(v=>v.trim())) rows.push(row); row=[];
      } else cell+=ch;
    }
    if (cell.length || row.length) { row.push(cell); rows.push(row); }
    const headers=(rows.shift() || []).map(v=>v.trim());
    return rows.map(values=>Object.fromEntries(headers.map((h,i)=>[h,(values[i] ?? "").trim()])));
  }
  async function fetchManifest() {
    const response=await fetch(fileUrl(CONFIG.manifest), {cache:"no-cache"});
    if (!response.ok) throw new Error(`Could not read repository manifest (HTTP ${response.status}).`);
    state.manifest=parseCSV(await response.text()).map(row=>({
      path:normPath(row.Relative_Path), category:row.Category || "", extension:(row.Extension || "").toLowerCase(), size:Number(row.Size_Bytes || 0)
    })).filter(row=>row.path);
    return state.manifest;
  }
  async function fetchJson(url) {
    const response=await fetch(url, {cache:"default"});
    if (!response.ok) throw new Error(`HTTP ${response.status}: ${url}`);
    return response.json();
  }
  function matchedFiles(def) {
    const extension=def.kind==="raster" ? [".tif",".tiff"] : [".geojson"];
    return state.manifest.filter(row=>extension.includes(row.extension) && def.match(row.path));
  }

  // 6) LEAFLET MAP + OSM STANDARD BASEMAP
  function initMap() {
    if (!window.L) throw new Error("Leaflet library did not load. Check the internet connection.");
    state.map=L.map("map", {center:CONFIG.center,zoom:CONFIG.zoom,minZoom:8,maxZoom:CONFIG.maxZoom,preferCanvas:true,zoomControl:false});
    state.renderer=L.canvas({padding:0.35});
    L.control.zoom({position:"topleft"}).addTo(state.map);
    state.osm=L.tileLayer(CONFIG.osmTiles, {maxZoom:CONFIG.maxZoom,attribution:CONFIG.osmAttribution,updateWhenIdle:true,keepBuffer:2}).addTo(state.map);
    L.control.scale({imperial:false,metric:true,position:"bottomleft"}).addTo(state.map);
    state.map.on("overlayadd overlayremove", activeLayerCount);
  }

  // 7) BUILD SEARCHABLE LAYER TREE FROM MANIFEST MATCHES
  function buildLayerTree() {
    const host=$("layerGroups"); host.innerHTML="";
    GROUPS.forEach(group=>{
      const section=document.createElement("section"); section.className="group";
      const head=document.createElement("button"); head.type="button"; head.className="group-toggle";
      head.innerHTML=`<span class="group-title"><span class="group-icon">${group.icon}</span>${esc(group.name)}</span><span class="chevron">⌄</span>`;
      head.addEventListener("click",()=>section.classList.toggle("collapsed"));
      section.appendChild(head);
      const items=document.createElement("div"); items.className="group-items";
      DEFINITIONS.filter(def=>def.group===group.name).forEach(def=>{
        const files=matchedFiles(def);
        const row=document.createElement("label"); row.className="layer-row";
        const box=document.createElement("input"); box.type="checkbox"; box.checked=!!def.defaultOn && files.length>0; box.disabled=files.length===0; box.dataset.layerId=def.id;
        const label=document.createElement("span"); label.className="layer-label"; label.textContent=def.title;
        const meta=document.createElement("small"); meta.className="layer-meta";
        meta.textContent=files.length ? `${files.length} ${files.length===1?"file":"parts/files"}` : "Not found in manifest";
        label.appendChild(meta);
        const tag=document.createElement("span"); tag.className="layer-state"; tag.id=`state-${def.id}`; tag.textContent=files.length?"Ready":"Missing";
        if (!files.length) tag.classList.add("error");
        box.addEventListener("change",()=>toggleLayer(def.id,box.checked));
        row.append(box,label,tag); items.appendChild(row);
        state.layers.set(def.id,{def,files,group:L.layerGroup(),loaded:false,loading:false,visible:box.checked,count:0,features:[],raster:null});
      });
      section.appendChild(items); host.appendChild(section);
    });
    $("statVectorLayers").textContent=num([...state.layers.values()].filter(x=>x.files.length && x.def.kind==="vector").length);
    $("statGeojsonFiles").textContent=num(state.manifest.filter(x=>x.extension===".geojson").length);
    $("statRasterFiles").textContent=num(state.manifest.filter(x=>[".tif",".tiff"].includes(x.extension)).length);
  }

  // 8) GENERIC ATTRIBUTE POPUPS + DYNAMIC SYMBOLOGY
  function findProp(props, keys) {
    const entries=Object.entries(props || {});
    for (const candidate of keys) {
      const found=entries.find(([key,value])=>key.toLowerCase()===candidate && value!==null && value!=="");
      if (found) return found[1];
    }
    for (const candidate of keys) {
      const found=entries.find(([key,value])=>key.toLowerCase().includes(candidate) && value!==null && value!=="");
      if (found) return found[1];
    }
    return null;
  }
  function popup(feature, def) {
    const props=feature.properties || {};
    const heading=findProp(props,["name","name_en","facility_name","station_name","school_name","hospital_name","road_name","ward_name","ward","ref","id"]) || def.title;
    const rows=Object.entries(props).filter(([,v])=>v!==null && v!=="" && v!==undefined && typeof v!=="object").slice(0,CONFIG.popupFields)
      .map(([key,value])=>`<div class="popup-row"><span class="popup-key">${esc(key)}</span><span class="popup-value">${esc(value)}</span></div>`).join("");
    return `<div class="popup-title">${esc(heading)}</div>${rows || '<div class="small-note">No attribute fields available.</div>'}`;
  }
  function numericProp(props, words) {
    const entries=Object.entries(props || {});
    for (const word of words) {
      const match=entries.find(([key,value])=>key.toLowerCase().includes(word) && value!==null && value!=="" && Number.isFinite(Number(value)));
      if (match) return Number(match[1]);
    }
    return null;
  }
  function fillRamp(props, fallback) {
    const value=numericProp(props,["access","score","coverage","percent","pct","population","pop","gap","priority","rank"]);
    if (value===null) return `${fallback}55`;
    if (value<=0) return "#293d70";
    if (value<25) return "#315fa0";
    if (value<50) return "#188e9b";
    if (value<75) return "#d0a947";
    return "#e66c61";
  }
  function geoStyle(feature, def) {
    const s={color:def.color || C.cyan,weight:def.weight || (def.fill?1.3:2),opacity:.92,fill:!!def.fill,
      fillColor:def.choropleth?fillRamp(feature.properties,def.color):def.color,fillOpacity: def.choropleth ? 0.43 : (def.fill ? 0.12 : 0),lineCap:"round",lineJoin:"round"};
    if (def.id==="city") Object.assign(s,{weight:3,fillOpacity:.025,dashArray:"7 5"});
    if (def.id==="wards") Object.assign(s,{weight:1,color:"#b4c7d3",fillColor:"#5a88a6",fillOpacity:.035});
    return s;
  }
  function geoPointStyle(def) {
    return {radius:def.id==="busStops"?4:5.5,color:"#eaf8ff",weight:1.2,fillColor:def.color || C.cyan,fillOpacity:.94,renderer:state.renderer};
  }
  function addGeoJson(data, def, target) {
    if (data?.type!=="FeatureCollection" || !Array.isArray(data.features)) throw new Error(`Invalid GeoJSON: ${def.title}`);
    const layer=L.geoJSON(data,{renderer:state.renderer,style:f=>geoStyle(f,def),pointToLayer:(f,ll)=>L.circleMarker(ll,geoPointStyle(def)),
      onEachFeature:(feature,child)=>{
        child.bindPopup(popup(feature,def),{maxWidth:340,minWidth:190});
        const name=findProp(feature.properties,["name","name_en","facility_name","station_name","road_name","ward_name"]);
        if (name) child.bindTooltip(esc(name),{sticky:true,direction:"top",opacity:.9});
      }});
    layer.addTo(target);
    return data.features;
  }

  // 9) FETCH DATA PARTS WITH CONTROLLED CONCURRENCY (LAZY LOADING)
  async function inBatches(files, size, worker) {
    for (let i=0;i<files.length;i+=size) {
      await Promise.all(files.slice(i,i+size).map(worker));
    }
  }
  async function loadVector(layerState) {
    const def=layerState.def;
    if (!layerState.files.length) throw new Error(`No manifest file matched ${def.title}`);
    let count=0; let bounds=null; const searchable=[];
    await inBatches(layerState.files,CONFIG.concurrentParts,async file=>{
      const data=await fetchJson(fileUrl(file.path));
      const features=addGeoJson(data,def,layerState.group);
      count+=features.length;
      features.forEach(feature=>searchable.push({feature,layerId:def.id,title:def.title}));
      const last=layerState.group.getLayers().slice(-1)[0];
      if (last && typeof last.getBounds==="function") {
        const b=last.getBounds(); if (b.isValid()) bounds=bounds?bounds.extend(b):b;
      }
    });
    layerState.count=count; layerState.features=searchable; layerState.loaded=true;
    if (def.id==="city" && bounds?.isValid()) { state.cityBounds=bounds; state.map.fitBounds(bounds.pad(.045),{maxZoom:12}); }
    return count;
  }
  async function loadRaster(layerState) {
    const file=layerState.files[0];
    if (!file) throw new Error(`No GeoTIFF found for ${layerState.def.title}`);
    if (typeof window.parseGeoraster!=="function" || typeof window.GeoRasterLayer!=="function") throw new Error("GeoTIFF libraries did not load. Check internet/CDN access.");
    const raster=await window.parseGeoraster(fileUrl(file.path));
    layerState.raster=new window.GeoRasterLayer({
      georaster:raster,opacity:.78,resolution:CONFIG.rasterResolution,
      pixelValuesToColorFn:values=>{
        const value=values?.[0];
        if (value===null || value===undefined || !Number.isFinite(Number(value)) || Number(value)<=0) return null;
        const max=Number(raster.maxs?.[0]) || 1;
        const t=Math.max(0,Math.min(1,Number(value)/max));
        const ramp=[[39,78,190],[22,160,205],[31,190,145],[236,194,73],[231,99,58]];
        const scaled=t*(ramp.length-1), i=Math.min(ramp.length-2,Math.floor(scaled)), f=scaled-i;
        const rgb=ramp[i].map((v,k)=>Math.round(v+(ramp[i+1][k]-v)*f));
        return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.78)`;
      }
    });
    layerState.loaded=true; layerState.count=0;
  }
  async function toggleLayer(id, visible) {
    const item=state.layers.get(id); if (!item) return;
    item.visible=visible;
    const checkbox=document.querySelector(`[data-layer-id="${id}"]`);
    const label=$(`state-${id}`);
    if (!visible) {
      if (item.def.kind==="raster") { if (item.raster && state.map.hasLayer(item.raster)) state.map.removeLayer(item.raster); }
      else if (state.map.hasLayer(item.group)) state.map.removeLayer(item.group);
      activeLayerCount(); return;
    }
    if (label) { label.textContent="Loading"; label.className="layer-state"; }
    message(`Loading ${item.def.title}…`);
    try {
      if (!item.loaded) {
        item.loading=true;
        if (item.def.kind==="raster") await loadRaster(item); else await loadVector(item);
        item.loading=false;
      }
      if (item.def.kind==="raster") { if (item.raster && !state.map.hasLayer(item.raster)) item.raster.addTo(state.map); }
      else if (!state.map.hasLayer(item.group)) item.group.addTo(state.map);
      if (label) { label.textContent=item.def.kind==="raster"?"Loaded":`${num(item.count)} loaded`; label.className="layer-state loaded"; }
      if (item.features.length) {
        state.searchIndex=state.searchIndex.filter(x=>x.layerId!==id).concat(item.features);
      }
      updateKpis(); updateCharts(); activeLayerCount();
      message(item.def.kind==="raster"?`${item.def.title} rendered.`:`${item.def.title}: ${num(item.count)} features loaded.`);
    } catch (error) {
      item.loading=false; item.visible=false; if (checkbox) checkbox.checked=false;
      if (label) { label.textContent="Error"; label.className="layer-state error"; }
      console.error(error); message(`${item.def.title} could not load: ${error.message}`,true);
    }
  }
  function activeLayerCount() {
    let count=0;
    state.layers.forEach(item=>{
      if (!item.visible) return;
      if (item.def.kind==="raster") { if (item.raster && state.map.hasLayer(item.raster)) count++; }
      else if (state.map.hasLayer(item.group)) count++;
    });
    $("activeLayerCount").textContent=`${count} layers active`;
  }

  // 10) KPI COUNTS FROM ACTUAL LOADED GEOJSON FEATURES
  function countOf(id) { return state.layers.get(id)?.count ?? null; }
  function updateKpis() {
    const hospital=countOf("hospitals"), school=countOf("schools"), college=countOf("colleges");
    const bus=countOf("busStops"), metro=countOf("metroStations"), tourism=countOf("tourism");
    const fullRoads=countOf("allRoads");
    const classRoads=[countOf("primaryRoads"),countOf("secondaryRoads"),countOf("tertiaryRoads")];
    const roads=fullRoads!==null?fullRoads:(classRoads.some(v=>v!==null)?classRoads.reduce((sum,v)=>sum+(v||0),0):null);
    $("kpiHospitals").textContent=hospital===null?"—":num(hospital);
    $("kpiEducation").textContent=school===null && college===null?"—":num((school||0)+(college||0));
    $("kpiBusStops").textContent=bus===null?"—":num(bus);
    $("kpiMetro").textContent=metro===null?"—":num(metro);
    $("kpiTourism").textContent=tourism===null?"—":num(tourism);
    $("kpiRoads").textContent=roads===null?"Not loaded":num(roads);
    const total=[...state.layers.values()].reduce((sum,x)=>sum+(x.loaded&&x.def.kind==="vector"?x.count:0),0);
    $("statLoadedFeatures").textContent=num(total);
  }

  // 11) CHARTS — ONLY REAL COUNTS FROM LOADED LAYERS (NO MOCK VALUES)
  function updateCharts() {
    if (!window.Chart) return;
    const facilities=[
      ["Hospitals","hospitals",C.hospital],["Schools","schools",C.school],["Colleges","colleges",C.college],
      ["Police Stations","police",C.police],["Healthcare","healthcare",C.healthcare]
    ].filter(([,id])=>state.layers.get(id)?.loaded);
    if (state.charts.facilities) state.charts.facilities.destroy();
    state.charts.facilities=new Chart($("facilityChart"),{
      type:"bar",
      data:{labels:facilities.length?facilities.map(x=>x[0]):["Enable facility layers"],datasets:[{data:facilities.length?facilities.map(x=>state.layers.get(x[1]).count):[0],backgroundColor:facilities.length?facilities.map(x=>x[2]):["#24435c"],borderRadius:5,borderSkipped:false,barThickness:17}]},
      options:{indexAxis:"y",responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{
        x:{beginAtZero:true,grid:{color:"rgba(130,170,195,.10)"},ticks:{color:"#819fb5",font:{size:8}}},
        y:{grid:{display:false},ticks:{color:"#c4d8e6",font:{size:9}}}
      }}
    });
    const groupCounts=GROUPS.map(group=>({label:group.name,value:[...state.layers.values()].filter(x=>x.def.group===group.name&&x.loaded&&x.def.kind==="vector").reduce((s,x)=>s+x.count,0),color:group.accent})).filter(x=>x.value>0);
    if (state.charts.mix) state.charts.mix.destroy();
    state.charts.mix=new Chart($("mixChart"),{
      type:"doughnut",
      data:{labels:groupCounts.length?groupCounts.map(x=>x.label):["No layers loaded"],datasets:[{data:groupCounts.length?groupCounts.map(x=>x.value):[1],backgroundColor:groupCounts.length?groupCounts.map(x=>x.color):["#24435c"],borderColor:"#0b1d30",borderWidth:3,hoverOffset:4}]},
      options:{responsive:true,maintainAspectRatio:false,cutout:"67%",plugins:{legend:{position:"right",labels:{color:"#b6cbdc",boxWidth:9,boxHeight:9,padding:10,font:{size:8}}}}}
    });
  }

  // 12) LEGEND + SEARCH
  function renderLegend() {
    const host=$("dynamicLegend"); host.innerHTML="";
    const rows=[
      ["Boundaries","fill",C.boundary,"Bengaluru / ward boundary"],
      ["Transportation","line",C.primary,"Primary roads"],["Transportation","line",C.secondary,"Secondary roads"],
      ["Transportation","line",C.tertiary,"Tertiary roads"],["Transportation","line",C.bus,"BMTC bus routes"],
      ["Transportation","dot",C.busStop,"Bus stops"],["Transportation","line",C.metro,"Metro lines"],
      ["Transportation","dot",C.metro,"Metro stations"],["Transportation","dot",C.rail,"Railway stations"],
      ["Facilities","dot",C.hospital,"Hospitals"],["Facilities","dot",C.school,"Schools"],
      ["Facilities","dot",C.college,"Colleges"],["Facilities","dot",C.police,"Police stations"],
      ["Tourism","dot",C.tourism,"Tourist attractions"],["Accessibility","fill",C.access,"Accessibility polygons"],
      ["Scenario Analysis","fill",C.scenario,"Scenario analysis polygons"]
    ];
    let previous="";
    rows.forEach(([group,type,color,label])=>{
      if (group!==previous) { previous=group; const h=document.createElement("div"); h.className="legend-group-title"; h.textContent=group; host.appendChild(h); }
      const item=document.createElement("div"); item.className="legend-item";
      const symbol=type==="line"?`<span class="legend-line" style="--legend-color:${color}"></span>`:type==="dot"?`<span class="legend-dot" style="--legend-color:${color}"></span>`:`<span class="legend-fill" style="--legend-color:${color}"></span>`;
      item.innerHTML=`<span class="legend-symbol">${symbol}</span><span>${esc(label)}</span>`; host.appendChild(item);
    });
  }
  function zoomToFeature(feature) {
    const geo=L.geoJSON(feature); const bounds=geo.getBounds();
    if (bounds.isValid()) state.map.fitBounds(bounds.pad(.45),{maxZoom:16});
  }
  function searchFeatures(query) {
    const host=$("searchResults"), term=query.trim().toLowerCase();
    if (!term) { host.classList.remove("visible"); host.innerHTML=""; return; }
    const matches=state.searchIndex.filter(item=>Object.entries(item.feature.properties||{}).map(([k,v])=>`${k} ${v??""}`).join(" ").toLowerCase().includes(term)).slice(0,12);
    const layerMatches=DEFINITIONS.filter(def=>def.title.toLowerCase().includes(term)).slice(0,5);
    host.innerHTML="";
    matches.forEach(item=>{
      const props=item.feature.properties||{};
      const title=findProp(props,["name","name_en","facility_name","station_name","road_name","ward_name","id"])||item.title;
      const button=document.createElement("button"); button.type="button"; button.className="search-result";
      button.innerHTML=`${esc(title)}<small>${esc(item.title)}</small>`;
      button.addEventListener("click",()=>zoomToFeature(item.feature)); host.appendChild(button);
    });
    layerMatches.forEach(def=>{
      const button=document.createElement("button"); button.type="button"; button.className="search-result";
      button.innerHTML=`${esc(def.title)}<small>Map layer</small>`;
      button.addEventListener("click",()=>{
        const checkbox=document.querySelector(`[data-layer-id="${def.id}"]`);
        if (checkbox&&!checkbox.checked) { checkbox.checked=true; toggleLayer(def.id,true); }
      }); host.appendChild(button);
    });
    if (!matches.length&&!layerMatches.length) host.innerHTML='<div class="small-note">No match in loaded layers. Enable the relevant layer first.</div>';
    host.classList.add("visible");
  }

  // 13) EVENT HANDLERS
  function bindEvents() {
    $("searchForm").addEventListener("submit",event=>{event.preventDefault();searchFeatures($("layerSearch").value);});
    $("layerSearch").addEventListener("input",event=>searchFeatures(event.target.value));
    $("fitMap").addEventListener("click",()=>state.cityBounds?.isValid()?state.map.fitBounds(state.cityBounds.pad(.04)):state.map.setView(CONFIG.center,CONFIG.zoom));
    $("resetMap").addEventListener("click",()=>state.map.setView(CONFIG.center,CONFIG.zoom));
    $("locateMe").addEventListener("click",()=>{
      if (!navigator.geolocation) { message("Geolocation is not supported by this browser.",true); return; }
      navigator.geolocation.getCurrentPosition(position=>{
        const ll=[position.coords.latitude,position.coords.longitude]; state.map.setView(ll,15);
        L.circleMarker(ll,{radius:7,color:"#fff",fillColor:"#22d3ee",fillOpacity:1,weight:2}).addTo(state.map).bindPopup("Your current location").openPopup();
      },error=>message(`Location not available: ${error.message}`,true),{enableHighAccuracy:true,timeout:10000});
    });
    $("fullscreenMap").addEventListener("click",()=>{
      const panel=$("mapPanel"); if (!document.fullscreenElement) panel.requestFullscreen?.(); else document.exitFullscreen?.();
      setTimeout(()=>state.map.invalidateSize(),300);
    });
    $("collapseLeft").addEventListener("click",()=>{
      const left=document.querySelector(".left-panel");
      const hidden=left.style.display==="none"; left.style.display=hidden?"flex":"none";
      document.querySelector(".workspace").style.gridTemplateColumns=hidden?"278px minmax(400px, 1fr) 342px":"minmax(400px, 1fr) 342px";
      setTimeout(()=>state.map.invalidateSize(),250);
    });
    $("loadDefaults").addEventListener("click",async()=>{
      for (const def of DEFINITIONS.filter(x=>x.defaultOn&&state.layers.get(x.id)?.files.length)) {
        const item=state.layers.get(def.id);
        if (!item.loaded) { const checkbox=document.querySelector(`[data-layer-id="${def.id}"]`); if (checkbox) checkbox.checked=true; await toggleLayer(def.id,true); }
      }
    });
    [$("insightsTab"),$("legendTab")].forEach(button=>button.addEventListener("click",()=>{
      const tab=button.dataset.tab;
      document.querySelectorAll(".right-tab").forEach(item=>{const active=item.dataset.tab===tab;item.classList.toggle("active",active);item.setAttribute("aria-selected",String(active));});
      $("insightsContent").hidden=tab!=="insights"; $("legendContent").hidden=tab!=="legend";
    }));
    window.addEventListener("resize",()=>state.map?.invalidateSize());
  }

  // 14) STARTUP
  async function start() {
    try {
      initMap(); bindEvents(); renderLegend(); status("Reading data manifest"); message("Connecting to the public GitHub data manifest…");
      await fetchManifest(); buildLayerTree(); status("Repository manifest ready",true);
      message(`Manifest loaded: ${num(state.manifest.length)} files indexed. Enable layers to load their features.`);
      for (const def of DEFINITIONS.filter(x=>x.defaultOn&&state.layers.get(x.id)?.files.length)) {
        const checkbox=document.querySelector(`[data-layer-id="${def.id}"]`); if (checkbox) checkbox.checked=true;
        await toggleLayer(def.id,true);
      }
      updateKpis(); updateCharts(); setTimeout(()=>state.map.invalidateSize(),350);
    } catch (error) {
      console.error("WebGIS startup error",error); status("Data connection issue",false);
      message(`Dashboard could not initialise: ${error.message}. Check repository visibility and internet access.`,true);
      $("layerGroups").innerHTML=`<div class="loading-inline error-inline">${esc(error.message)}</div>`;
    }
  }
  if (document.readyState==="loading") document.addEventListener("DOMContentLoaded",start); else start();
})();
