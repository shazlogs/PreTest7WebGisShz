var wms_layers = [];


        var lyr_Positronretina_0 = new ol.layer.Tile({
            'title': 'Positron (retina)',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 4.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png'
            })
        });
var format_JalanKotaKediriJalann_Fix_Bisa_1 = new ol.format.GeoJSON();
var features_JalanKotaKediriJalann_Fix_Bisa_1 = format_JalanKotaKediriJalann_Fix_Bisa_1.readFeatures(json_JalanKotaKediriJalann_Fix_Bisa_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanKotaKediriJalann_Fix_Bisa_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanKotaKediriJalann_Fix_Bisa_1.addFeatures(features_JalanKotaKediriJalann_Fix_Bisa_1);
var lyr_JalanKotaKediriJalann_Fix_Bisa_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanKotaKediriJalann_Fix_Bisa_1, 
                style: style_JalanKotaKediriJalann_Fix_Bisa_1,
                popuplayertitle: 'Jalan Kota Kediri — Jalann_Fix_Bisa',
                interactive: true,
                title: '<img src="styles/legend/JalanKotaKediriJalann_Fix_Bisa_1.png" /> Jalan Kota Kediri — Jalann_Fix_Bisa'
            });
var format_HalteKotaKediriHalte_Fixbisa_2 = new ol.format.GeoJSON();
var features_HalteKotaKediriHalte_Fixbisa_2 = format_HalteKotaKediriHalte_Fixbisa_2.readFeatures(json_HalteKotaKediriHalte_Fixbisa_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HalteKotaKediriHalte_Fixbisa_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HalteKotaKediriHalte_Fixbisa_2.addFeatures(features_HalteKotaKediriHalte_Fixbisa_2);
var lyr_HalteKotaKediriHalte_Fixbisa_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HalteKotaKediriHalte_Fixbisa_2, 
                style: style_HalteKotaKediriHalte_Fixbisa_2,
                popuplayertitle: 'Halte Kota Kediri — Halte_Fix bisa',
                interactive: true,
    title: 'Halte Kota Kediri — Halte_Fix bisa<br />\
    <img src="styles/legend/HalteKotaKediriHalte_Fixbisa_2_0.png" /> Halte Ahmad Dahlan<br />\
    <img src="styles/legend/HalteKotaKediriHalte_Fixbisa_2_1.png" /> Halte Imam Bonjol<br />\
    <img src="styles/legend/HalteKotaKediriHalte_Fixbisa_2_2.png" /> Halte Permata Hijau<br />\
    <img src="styles/legend/HalteKotaKediriHalte_Fixbisa_2_3.png" /> Halte Semampir<br />\
    <img src="styles/legend/HalteKotaKediriHalte_Fixbisa_2_4.png" /> Halte Semeru<br />' });
var format_AreaKomersialTerjangkau400MClipAreaKomersil_3 = new ol.format.GeoJSON();
var features_AreaKomersialTerjangkau400MClipAreaKomersil_3 = format_AreaKomersialTerjangkau400MClipAreaKomersil_3.readFeatures(json_AreaKomersialTerjangkau400MClipAreaKomersil_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaKomersialTerjangkau400MClipAreaKomersil_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaKomersialTerjangkau400MClipAreaKomersil_3.addFeatures(features_AreaKomersialTerjangkau400MClipAreaKomersil_3);
var lyr_AreaKomersialTerjangkau400MClipAreaKomersil_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaKomersialTerjangkau400MClipAreaKomersil_3, 
                style: style_AreaKomersialTerjangkau400MClipAreaKomersil_3,
                popuplayertitle: 'Area Komersial Terjangkau (400M) — Clip Area Komersil',
                interactive: true,
                title: '<img src="styles/legend/AreaKomersialTerjangkau400MClipAreaKomersil_3.png" /> Area Komersial Terjangkau (400M) — Clip Area Komersil'
            });
var format_AreaPerumahanTerjangkau800MClipAreaPerumahan_4 = new ol.format.GeoJSON();
var features_AreaPerumahanTerjangkau800MClipAreaPerumahan_4 = format_AreaPerumahanTerjangkau800MClipAreaPerumahan_4.readFeatures(json_AreaPerumahanTerjangkau800MClipAreaPerumahan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaPerumahanTerjangkau800MClipAreaPerumahan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaPerumahanTerjangkau800MClipAreaPerumahan_4.addFeatures(features_AreaPerumahanTerjangkau800MClipAreaPerumahan_4);
var lyr_AreaPerumahanTerjangkau800MClipAreaPerumahan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaPerumahanTerjangkau800MClipAreaPerumahan_4, 
                style: style_AreaPerumahanTerjangkau800MClipAreaPerumahan_4,
                popuplayertitle: 'Area Perumahan Terjangkau (800M) — Clip Area Perumahan',
                interactive: true,
                title: '<img src="styles/legend/AreaPerumahanTerjangkau800MClipAreaPerumahan_4.png" /> Area Perumahan Terjangkau (800M) — Clip Area Perumahan'
            });
var format_AreaPublikTerjangkau400MClipAreaPublik_5 = new ol.format.GeoJSON();
var features_AreaPublikTerjangkau400MClipAreaPublik_5 = format_AreaPublikTerjangkau400MClipAreaPublik_5.readFeatures(json_AreaPublikTerjangkau400MClipAreaPublik_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaPublikTerjangkau400MClipAreaPublik_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaPublikTerjangkau400MClipAreaPublik_5.addFeatures(features_AreaPublikTerjangkau400MClipAreaPublik_5);
var lyr_AreaPublikTerjangkau400MClipAreaPublik_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaPublikTerjangkau400MClipAreaPublik_5, 
                style: style_AreaPublikTerjangkau400MClipAreaPublik_5,
                popuplayertitle: 'Area Publik Terjangkau (400M) — Clip Area Publik',
                interactive: true,
                title: '<img src="styles/legend/AreaPublikTerjangkau400MClipAreaPublik_5.png" /> Area Publik Terjangkau (400M) — Clip Area Publik'
            });

lyr_Positronretina_0.setVisible(true);lyr_JalanKotaKediriJalann_Fix_Bisa_1.setVisible(true);lyr_HalteKotaKediriHalte_Fixbisa_2.setVisible(true);lyr_AreaKomersialTerjangkau400MClipAreaKomersil_3.setVisible(true);lyr_AreaPerumahanTerjangkau800MClipAreaPerumahan_4.setVisible(true);lyr_AreaPublikTerjangkau400MClipAreaPublik_5.setVisible(true);
var layersList = [lyr_Positronretina_0,lyr_JalanKotaKediriJalann_Fix_Bisa_1,lyr_HalteKotaKediriHalte_Fixbisa_2,lyr_AreaKomersialTerjangkau400MClipAreaKomersil_3,lyr_AreaPerumahanTerjangkau800MClipAreaPerumahan_4,lyr_AreaPublikTerjangkau400MClipAreaPublik_5];
lyr_JalanKotaKediriJalann_Fix_Bisa_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Klasifikas': 'Klasifikas', 'ORDE01': 'ORDE01', 'ORDE02': 'ORDE02', 'ORDE03': 'ORDE03', 'ORDE04': 'ORDE04', 'JNSRSR': 'JNSRSR', 'STSJRN': 'STSJRN', 'WADMPR': 'WADMPR', 'WADMKK': 'WADMKK', 'Nama Jalan': 'Nama Jalan', 'SBDATA': 'SBDATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', });
lyr_HalteKotaKediriHalte_Fixbisa_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Nama Halte': 'Nama Halte', 'Jenis': 'Jenis', });
lyr_AreaKomersialTerjangkau400MClipAreaKomersil_3.set('fieldAliases', {'Zona': 'Zona', 'OBJECTID': 'OBJECTID', 'Nama Halte': 'Nama Halte', 'REMARK': 'REMARK', 'type': 'type', 'start': 'start', 'Jangkauan ': 'Jangkauan ', 'Luas (M2)': 'Luas (M2)', 'Luas Total': 'Luas Total', 'Persentase': 'Persentase', });
lyr_AreaPerumahanTerjangkau800MClipAreaPerumahan_4.set('fieldAliases', {'NAMZON': 'NAMZON', 'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'type': 'type', 'start': 'start', 'Jangkauan': 'Jangkauan', 'LuasM2': 'LuasM2', 'LuasAllM2': 'LuasAllM2', 'Persentase': 'Persentase', });
lyr_AreaPublikTerjangkau400MClipAreaPublik_5.set('fieldAliases', {'Zona': 'Zona', 'OBJECTID': 'OBJECTID', 'Nama Halte': 'Nama Halte', 'REMARK': 'REMARK', 'type': 'type', 'start': 'start', 'Jangkauan ': 'Jangkauan ', 'Luas (M2)': 'Luas (M2)', 'Luas Total': 'Luas Total', 'Persentase': 'Persentase', });
lyr_JalanKotaKediriJalann_Fix_Bisa_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'Klasifikas': 'TextEdit', 'ORDE01': 'TextEdit', 'ORDE02': 'TextEdit', 'ORDE03': 'TextEdit', 'ORDE04': 'TextEdit', 'JNSRSR': 'TextEdit', 'STSJRN': 'TextEdit', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'Nama Jalan': 'TextEdit', 'SBDATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', });
lyr_HalteKotaKediriHalte_Fixbisa_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'Nama Halte': 'TextEdit', 'Jenis': 'TextEdit', });
lyr_AreaKomersialTerjangkau400MClipAreaKomersil_3.set('fieldImages', {'Zona': 'TextEdit', 'OBJECTID': 'TextEdit', 'Nama Halte': 'TextEdit', 'REMARK': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', 'Jangkauan ': 'TextEdit', 'Luas (M2)': 'TextEdit', 'Luas Total': 'TextEdit', 'Persentase': 'TextEdit', });
lyr_AreaPerumahanTerjangkau800MClipAreaPerumahan_4.set('fieldImages', {'NAMZON': 'TextEdit', 'OBJECTID': 'TextEdit', 'Name': 'TextEdit', 'REMARK': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', 'Jangkauan': 'TextEdit', 'LuasM2': 'TextEdit', 'LuasAllM2': 'TextEdit', 'Persentase': 'TextEdit', });
lyr_AreaPublikTerjangkau400MClipAreaPublik_5.set('fieldImages', {'Zona': 'TextEdit', 'OBJECTID': 'TextEdit', 'Nama Halte': 'TextEdit', 'REMARK': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', 'Jangkauan ': 'TextEdit', 'Luas (M2)': 'TextEdit', 'Luas Total': 'TextEdit', 'Persentase': 'TextEdit', });
lyr_JalanKotaKediriJalann_Fix_Bisa_1.set('fieldLabels', {'OBJECTID': 'hidden field', 'Klasifikas': 'inline label - visible with data', 'ORDE01': 'hidden field', 'ORDE02': 'hidden field', 'ORDE03': 'hidden field', 'ORDE04': 'hidden field', 'JNSRSR': 'hidden field', 'STSJRN': 'hidden field', 'WADMPR': 'hidden field', 'WADMKK': 'hidden field', 'Nama Jalan': 'inline label - visible with data', 'SBDATA': 'hidden field', 'SHAPE_Leng': 'hidden field', 'Shape_Le_1': 'hidden field', });
lyr_HalteKotaKediriHalte_Fixbisa_2.set('fieldLabels', {'OBJECTID': 'hidden field', 'Nama Halte': 'inline label - visible with data', 'Jenis': 'hidden field', });
lyr_AreaKomersialTerjangkau400MClipAreaKomersil_3.set('fieldLabels', {'Zona': 'hidden field', 'OBJECTID': 'hidden field', 'Nama Halte': 'inline label - visible with data', 'REMARK': 'hidden field', 'type': 'hidden field', 'start': 'hidden field', 'Jangkauan ': 'hidden field', 'Luas (M2)': 'inline label - visible with data', 'Luas Total': 'hidden field', 'Persentase': 'hidden field', });
lyr_AreaPerumahanTerjangkau800MClipAreaPerumahan_4.set('fieldLabels', {'NAMZON': 'hidden field', 'OBJECTID': 'hidden field', 'Name': 'inline label - visible with data', 'REMARK': 'hidden field', 'type': 'hidden field', 'start': 'hidden field', 'Jangkauan': 'hidden field', 'LuasM2': 'inline label - visible with data', 'LuasAllM2': 'hidden field', 'Persentase': 'hidden field', });
lyr_AreaPublikTerjangkau400MClipAreaPublik_5.set('fieldLabels', {'Zona': 'hidden field', 'OBJECTID': 'hidden field', 'Nama Halte': 'inline label - visible with data', 'REMARK': 'hidden field', 'type': 'hidden field', 'start': 'hidden field', 'Jangkauan ': 'hidden field', 'Luas (M2)': 'inline label - visible with data', 'Luas Total': 'hidden field', 'Persentase': 'hidden field', });
lyr_AreaPublikTerjangkau400MClipAreaPublik_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});