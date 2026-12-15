export default FeatureToolTip;
declare namespace FeatureToolTip {
    function init(viewerDiv: Element, viewer: itowns.View): void;
    function addLayer(layer: itowns.Layer, options: {
        filterGeometries?: Function | undefined;
        format?: Function | undefined;
        filterProperties?: string[] | undefined;
        filterAllProperties?: boolean | undefined;
    }): itowns.Layer;
}
import * as itowns from 'itowns';
