<template>
  <div class="cesium-fullscreen-container">
    <vc-viewer
      ref="viewerRef"
      class="cesium-viewer"
      :animation="false"
      :timeline="false"
      :baseLayerPicker="false"
      :geocoder="false"
      :homeButton="true"
      :sceneModePicker="true"
      :fullscreenButton="true"
      :navigationHelpButton="false"
      :selectionIndicator="true"
      :infoBox="true"
      :requestRenderMode="true"
      :maximumRenderTimeChange="0.0"
      :scene3DOnly="false"
      :imageryProvider="null"
    >
    </vc-viewer>
  </div>
</template>

<script setup>
import { ref, onMounted, markRaw, onUnmounted } from 'vue';

const viewerRef = ref(null);
let cesiumViewer = null;
let timer = null;

onMounted(() => {
  timer = setTimeout(() => {
    try {
      cesiumViewer = markRaw(viewerRef.value?.cesiumViewer || viewerRef.value?.cesiumObject || null);
      if (cesiumViewer) {
        console.log('✅ vc-viewer 实例获取成功');
        cesiumViewer.imageryLayers.removeAll();
        const gaodeImagery = new window.Cesium.UrlTemplateImageryProvider({
          url: 'https://webst01.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}',
          maximumLevel: 18,
          credit: new window.Cesium.Credit('高德地图')
        });
        cesiumViewer.imageryLayers.addImageryProvider(gaodeImagery);
        cesiumViewer.camera.flyTo({
          destination: window.Cesium.Cartesian3.fromDegrees(116.403874, 39.914885, 5000),
          duration: 2
        });
      } else {
        console.error('❌ 未获取到 vc-viewer 实例');
      }
    } catch (err) {
      console.error('实例操作错误：', err);
    }
  }, 2000);
});

onUnmounted(() => {
  clearTimeout(timer);
  if (cesiumViewer) {
    cesiumViewer.destroy();
    cesiumViewer = null;
  }
});
</script>

<style scoped>
.cesium-fullscreen-container {
  position: fixed !important;
  top: 0 !important;
  left: 0 !important;
  width: 100vw !important;
  height: 100vh !important;
  margin: 0 !important;
  padding: 0 !important;
  overflow: hidden !important;
  z-index: 1 !important;
}

.cesium-viewer {
  width: 100% !important;
  height: 100% !important;
  z-index: 2 !important;
}

:global(html),
:global(body),
:global(#app) {
  margin: 0 !important;
  padding: 0 !important;
  height: 100% !important;
  overflow: hidden !important;
  font-size: 14px !important;
}

:global(.cesium-viewer-toolbar) {
  z-index: 9999 !important;
}
</style>