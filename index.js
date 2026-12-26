
const [Map, MapView,BasemapToggle,Expand,Home,Search,BasemapGallery] = await $arcgis.import([
        "@arcgis/core/Map.js",
        "@arcgis/core/views/MapView.js",
        "@arcgis/core/widgets/BasemapToggle.js",
        "@arcgis/core/widgets/Expand.js",
        "@arcgis/core/widgets/Home.js",
        "@arcgis/core/widgets/Search.js",
        "@arcgis/core/widgets/BasemapGallery.js"
    ]);  
const map = new Map({
    basemap : "osm"
    // basemap:"oceans"
    // basemap:"hybrid"
    // basemap:"terrain"
    // basemap:"dark-gray-vector"
    // basemap:"gray-vector"
    // basemap:"streets-vector"
    // basemap:"streets-navigation-vector"
    // basemap:"topo-vector"
    // basemap:"streets-relief-vector" 
    // basemap:"streets-night-vector"
    // basemap:"satellite"
}) 

const mapview = new MapView({
    container: "dis",
    map: map,
    zoom: 5,
    center: [78.9629, 20.5937]
});

const basemaptoggle = new BasemapToggle({
    view: mapview,
    nextBasemap: "satellite",
    // nextBasemap: "topo-vector"
});

// mapview.ui.add(basemaptoggle,"top-right")

const bt_expand = new Expand({
    view: mapview,
    content: basemaptoggle
});

mapview.ui.add(bt_expand, "top-left")

const home = new Home({
    view: mapview,
});

mapview.ui.add(home, "top-left")

const search= new Search({
    view: mapview,
});

// mapview.ui.add(search, "top-left")

const search_expand = new Expand({
    view : mapview,
    content : search
}); 

mapview.ui.add(search_expand, "top-left")

const bg= new BasemapGallery({
    view: mapview 
});

// mapview.ui.add(bg, "top-left")

const bg_expand = new Expand({
    view : mapview,
    content : bg
});

mapview.ui.add(bg_expand, "top-left")




console.log(mapview) 
