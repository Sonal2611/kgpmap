ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([9718444.497782, 2549112.551270, 9721004.563423, 2550396.693346]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_IITKharagpur_1 = new ol.format.GeoJSON();
var features_IITKharagpur_1 = format_IITKharagpur_1.readFeatures(json_IITKharagpur_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IITKharagpur_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IITKharagpur_1.addFeatures(features_IITKharagpur_1);
var lyr_IITKharagpur_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IITKharagpur_1, 
                style: style_IITKharagpur_1,
                popuplayertitle: 'IIT Kharagpur',
                interactive: true,
                title: '<img src="styles/legend/IITKharagpur_1.png" /> IIT Kharagpur'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_IITKharagpur_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_IITKharagpur_1];
lyr_IITKharagpur_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_IITKharagpur_1.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_IITKharagpur_1.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_IITKharagpur_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});