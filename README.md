# xgis-cesium-mars3d

<p>
<a href="https://www.npmjs.com/package/xgis-cesium-mars3d" target="_blank">
 <img src="https://img.shields.io/npm/v/xgis-cesium-mars3d?color=orange&logo=npm" />
</a>
<a href="https://www.npmjs.com/package/xgis-cesium-mars3d" target="_blank">
 <img src="https://img.shields.io/npm/dt/xgis-cesium-mars3d?logo=npm"/>
</a>
</p>

> `xgis-cesium-mars3d`是基于mars3d-cesium开发的，结合项目经验积累，进行定制的内部使用版。
> 非商业项目免费使用，商业应用请购买使用授权key。

## 展示与mars3d集成应用能力的示例代码

示例代码来源：http://mars3d.cn/editor-vue.html?key=ex_7_0_0&id=control/inside/contextmenu

### 瓦片图层示例

项目通过 pnpm 链接到同级仓库的 `../xgis-cesium-mars3d/publish`。运行 `pnpm install` 和 `pnpm dev`，用地图右下角的 **PMTiles 矢量**、**Style v8 矢量** 和 **PMTiles 栅格** 按钮加载图层。再次点击对应按钮即可卸载。

`pnpm dev` 和 `pnpm preview` 会代理 Protomaps 的 Range 请求。部署 `dist` 时，将同源路径 `/pmtiles-protomaps/v4.pmtiles` 转发至 `https://latest.protomaps.com/v4.pmtiles`，并保留请求的 `Range` 头和上游的 `206 Partial Content` 响应。

**地表覆盖** 按钮加载本地 VersaTiles 服务的 `landcover-vector` 图层，再次点击卸载。请求模板为 `http://127.0.0.1:10008/tiles/landcover-vector/{z}/{x}/{y}`（不带扩展名），例如 `http://127.0.0.1:10008/tiles/landcover-vector/0/0/0`。样式使用 `landcover` 子图层的 `kind` 字段分类着色，数据最高 10 级，更高层级沿用第 10 级数据。启动服务：`versatiles serve -p 10008 elevation-raster-china-10.pmtiles landcover-vector.versatiles`。

#### 本地 PMTiles 与 Brotli 解压

点击右下角 **本地 PMTiles · Brotli**，自动加载测试档案 `D:\工作空间\2026项目\长光项目\长光数据\osm-vector-china-12.pmtiles`。面板提供重新加载、选择本地文件、数据范围和北京街道视图，再次点击示例按钮卸载图层。

- `pnpm dev` 和 `pnpm preview` 通过 `/local-pmtiles/osm-vector-china-12.pmtiles` 按 Range 读取该档案，不复制到 `public` 或打包进 `dist`。可在 `.env.local` 中设置 `PMTILES_FILE=D:/数据/其他.pmtiles` 并重启服务，更换测试档案。
- **选择本地文件** 直接使用浏览器 `File.slice()` 按需读取，无需上传；部署静态 `dist` 后也可使用此入口。静态部署若要使用“加载测试数据”，需另行配置相同 URL 的 Range 文件服务。
- 数据为 PMTiles v3、MVT、Shortbread 1.1 图层结构，0–12 级，目录和元数据使用 Gzip，瓦片使用 Brotli。示例样式包含海洋、陆地、水面、水系、道路、建筑和边界，不依赖在线字体或精灵。其他图层结构的档案需要调整 `src/map/shortbreadStyle.ts`。
- `src/map/pmtilesArchive.ts` 给 PMTiles 档案及目录缓存配置同一解压器，保留默认 Gzip / 无压缩支持；首次遇到 Brotli 时懒加载 `brotli-dec-wasm`。WASM 内联到本地模块，不需要 CDN 或后端解压服务。将配置好的档案实例传给 `addPmtilesVectorLayer`，避免 SDK 重新创建默认解压器。

`pnpm test` 覆盖本地文件混合压缩、Brotli 目录/元数据、解压缓冲区独立性以及 HTTP Range 读取。使用真实数据复测（PowerShell）：

```powershell
$env:PMTILES_TEST_FILE = 'D:\工作空间\2026项目\长光项目\长光数据\osm-vector-china-12.pmtiles'
pnpm test
```


## 基于Cesium+Typescript+VUE的三维开发框架


- v0.0.1  (内测版)对接基于mars3d-cesium发布版1.125.0（只外部依赖，不导出Cesium全局对象），对应xgis-cesium 0.2.8版本.


## 核心功能

- 核心的XViewer是扩展Cesium.CesiumWidget的实现，增加很多基础功能

- 基础图层管理，支持多种地图底图

- 图层树管理功能

- 三维标绘功能

- 空间分析功能

- 天气（积雪效果）

- 三维矢量注记


------

![三维图层管理](https://zorrowm.github.io/npm/layermanage.png)



![三维标绘](https://zorrowm.github.io/npm/plot3d.png)

![可视域分析](https://zorrowm.github.io/npm/Analysis1.png)

![模型剖分裁切](https://zorrowm.github.io/npm/Analysis2.png)


![坡度坡向计算](https://zorrowm.github.io/npm/Analysis3.png)

![模型压平-大雁塔](https://zorrowm.github.io/npm/dayanta_flat.png)

![地形压平](https://zorrowm.github.io/npm/terrain_flat.png)

![模型积雪效果](https://zorrowm.github.io/npm/snowCover.png)

![三维注记](https://zorrowm.github.io/npm/vector_annotation.png)


------

## 开发文档

API开发文档v0.1.9：https://zorrowm.github.io/api-doc/xgis-cesium-v0.1.9/index.html

开发示例地址：https://3d.gis.digsur.com/#/product/index

## 安装

`npm i xgis-cesium-mars3d`

不用再单独安装`mars3d-cesium`

需要引入类库样式：
`import 'xgis-cesium-mars3d/dist/index.css'`

## 使用方法

### 1、安装mars3d-cesium库

### 2、使用XViewer初始化构建球

```typescript
    import {XViewer} from 'xgis-cesium-mars3d';
    import * as Cesium from 'mars3d-cesium';

//初始化地球
    function initCesiumViewer() {
      //@ts-ignore
      // if(!window.CESIUM_BASE_URL)
      // {
      //   //@ts-ignore
      //   window.CESIUM_BASE_URL='./cesium/';
      // }
      try {
        //https://cesium.com/learn/cesiumjs/ref-doc/Viewer.html#.ConstructorOptions
        const viewer = new XViewer('cesiumContainer', {
          animation: false, //是否创建动画小器件，左下角仪表
          baseLayerPicker: false, //是否显示图层选择器
          fullscreenButton: false, //是否显示全屏按钮
          geocoder: false, //是否显示geocoder小器件，右上角查询按钮
          homeButton: false, //是否显示home按钮
          infoBox: false, //是否显示信息框
          sceneModePicker: false, //是否显示3D/2D选择器
          selectionIndicator: false, //是否显示选取指示器组件 鼠标绿色框
          timeline: false, // 是否显示时间轴
          navigationHelpButton: false, // 是否显示右上角的帮助按钮
          vrButton: false, // 是否显示双屏
          scene3DOnly: true, // 如果设置为true,则所有几何图形以3d模式绘制以节约gpu资源
          fullscreenElement: document.body, //全屏时渲染的html元素
          navigationInstructionsInitiallyVisible: false,
          contextOptions: {
            // cesium状态下允许canvas转图片convertToImage
            webgl: {
              alpha: false,
              depth: false,
              stencil: true,
              antialias: true,
              premultipliedAlpha: true,
              preserveDrawingBuffer: true, //通过canvas.toDataURL()实现截图需要将该项设置为true
              failIfMajorPerformanceCaveat: false
            },
            //https://juejin.cn/post/7265042701065437220
            // requestWebgl1: false,
          },
          //https://cesium.com/learn/cesiumjs/ref-doc/Viewer.html?classFilter=Viewer
          //https://cesium.com/blog/2018/01/24/cesium-scene-rendering-performance/
          requestRenderMode: true,//优化性能，需要主动触发更新   scene.requestRender();
          targetFrameRate: 60,
          orderIndependentTranslucency: true,
          automaticallyTrackDataSourceClocks: false,
          dataSources: undefined,
          terrainShadows: Cesium.ShadowMode.DISABLED,
          //是正确的
          baseLayer: false,
          // terrainProvider: await Cesium.createWorldTerrainAsync({
          //      requestVertexNormals: true,
          //      requestWaterMask: true,     // 动态水流
          // }),
          //默认地形-无地形
          terrainProvider: new Cesium.EllipsoidTerrainProvider(),
        });
        viewer.clock.currentTime = Cesium.JulianDate.fromDate(new Date());
        return viewer;
      }
      catch (error) {
        Global.Message.err('Cesium Viewer初始化失败！');
        Global.Logger().error('Cesium Viewer初始化失败', error);
      }
      return undefined;
    }
```

### 3、调用开发示例

```typescript
      Global.CesiumViewer = initCesiumViewer();
      if (Global.CesiumViewer) {
        const xviewer = Global.CesiumViewer as XViewer;
      //   const terrain = TerrainFactory.createUrlTerrain({
      // url: 'http://data.marsgis.cn/terrain'
      // });
   
      //   //地形
      //   xviewer.setTerrain(terrain);
        //默认单张图片，作为底图
        xviewer.setBasicLayer('ARCGIS_IMG');
        // xviewer.flyToPosition(new Position(116.2698, 36.3475, 203,5.69,-26.2,360));
       
        // xviewer.Weather.rain.enable=true;
        // setTimeout(() => {
        //   xviewer.Weather.rain.destroy();
        //   xviewer.scene.requestRender();
        // }, 5000);
      }
```

### 4、三维应用示例

 [更多示例](https://3d.gis.digsur.com/#/product/apiexamples)

基础示例：https://3d.gis.digsur.com/#/product/apiexamples?wid=imageBaseLayerWidget

### 5、 空间分析—示例代码

> 大部分空间分析功能需要使用turf库，需要单独引用最新的 turf.min.js

 <script src="js/turf.min.js"></script>

- 初始化Analysis 对象：
  
   ```ts
   if (Global.CesiumViewer) {
    viewer = Global.CesiumViewer;
    analysisHelper = new Analysis(viewer);
    }
   ```
   
   
   
- 方量分析：
  
  ```ts
  analysisHelper.volumeAnalysis(res=>{
            // console.log('输出统计结果：',res)
            if(res)
            {
              planeHeightRef.value=res.planeHeight;
              wallMinHeightRef.value=res.wallMinHeight;
              wallMaxHeightRef.value=res.wallMaxHeight;
            }
          });
  ```
  
  
  
- 区域等高线
  
  ```ts
      analysisHelper.calculateContourLines(100);
  ```
  
  
  
- 缓冲区分析

```ts
function shapeChanged(value, evt) {
  switch (value) {
    case 'point':
      if (analysisHelper)
        plotHelper.draw(EnumPoltType.POINT, (data) => {
          // console.log(data,'point111111111111111')
          analysisHelper.bufferPoint(data.position, bufferRadius.value);
        }, undefined);
      break;
    case 'line':
      if (analysisHelper)
        plotHelper.draw(EnumPoltType.POLYLINE, (data) => {
          analysisHelper.bufferPolyline(data.positions, bufferRadius.value);
        }, undefined);
      break;
    case 'polygon':
      if (analysisHelper)
        plotHelper.draw(EnumPoltType.POLYGON, (data) => {
          analysisHelper.bufferPolygon(data.positions, bufferRadius.value);
        }, undefined);
      break;
  }
}
```



- 叠置分析（多边形）

```ts
/**

 * 两个面叠置分析
 * @param value 
 * @param evt 
   */
   function doTurfAnalysis() {
     if (!poly1 || !poly2) {
   Global.Message.warn('必须绘制两个面，不能为空！')
   return;
     }

  if (analysisHelper) {
    switch (turfMethod.value) {
      case 'intersect': //相交
        analysisHelper.intersectByTurf(poly1, poly2);
        break;
      case 'union':
        analysisHelper.unionByTurf(poly1, poly2);
        break;
      case 'defference':
        analysisHelper.differenceByTurf(poly1, poly2);
        break;
    }

  }
}
```



- 坡度坡向分析

```ts
function doSlopeAndAspect() {
  if (analysisHelper)
    analysisHelper.calculateSlopeAndAspect(cellWidth.value, arrowSize.value, 			maxCellSize.value);
}
```



- 可视域分析
  
  ```ts
      analysisHelper.viewShedAnalysis();
  ```
  
  


- 多边形裁切模型

  ```ts
  function doPolygonClipping() {
      const targetTileset = Global.Tileset3D ?? tilesetResult;
      if (analysisHelper) {
        analysisHelper.clipTilesetByPolygon(targetTileset, innerClipRef.value);
      }
  }
  ```

- 模型压平

  ```ts
  const flatNumRef=ref<number>(-30);
  function doFlatModel()
  {
  
    if(!flatTool)
    flatTool=analysisHelper.createFlatTilesetHelper(tilesetResult,0);
    
    analysisHelper.flatTileset3D(flatNumRef.value,undefined,id=>{
        currentID=id;
    });
  }
  function clearFlatModel()
  {
    if(currentID)
    {
        analysisHelper.clearFlatRegion(currentID);
    }
  }
  ```
  

###  6、 地形压平—示例代码

> 调用EnableTerrainProviderFlat实现扩展Cesium.CesiumTerrainProvider支持地形压平，需要window.turf对象不为空。参考实现：https://juejin.cn/post/7350624030464180234



```ts
import { XViewer, Cesium,TerrainFactory,EnableTerrainProviderFlat } from 'xgis-cesium-mars3d';

//初始化地形
        EnableTerrainProviderFlat();
        const terrain = TerrainFactory.createUrlTerrain({
          url: 'http://data.marsgis.cn/terrain'
          });
      //地形
       xviewer.setTerrain(terrain);
```

**地形压平的功能应用代码：**

```ts
function doFlatModel()
{
    if(plotHelper)
    plotHelper.draw(EnumPoltType.POLYGON, (data) => {
        console.log(data.positions,'positions0000000000');
        const polygon=Parse.parsePolygonCoordToArray(data.positions, true)
         const terrainFlat= viewer.scene.terrainProvider;
        if(terrainFlat)
        {
          uid=uuid();
         terrainFlat.addTerrainEditsData(uid,polygon,0);
        }
        }, undefined);
}
function clearFlatModel()
{
  if(uid)
  {
    const terrainFlat= viewer.scene.terrainProvider;
    if(terrainFlat)
    {
      terrainFlat.removeTerrainEditsData(uid);
    }
  }
}
```



### 7、下雪积雪效果——示例代码

> 积雪效果是使用CustomShader
>
> https://cesium.com/learn/cesiumjs/ref-doc/CustomShader.html
>
> A user defined GLSL shader used with [`Model`](https://cesium.com/learn/cesiumjs/ref-doc/Model.html) as well as [`Cesium3DTileset`](https://cesium.com/learn/cesiumjs/ref-doc/Cesium3DTileset.html).



开启下雪和积雪效果：**自动绑定Model和Cesium3DTileset**

```ts
  viewer.Weather.snow.enable=true;//下雪
  viewer.Weather.snowCover.enable=true;//积雪
```

提高（降低）积雪速度：**默认为1，大于0的数字**

```ts
 viewer.Weather.snowCover.speed=20;
```

暂停积雪

```ts
 viewer.Weather.snowCover.enable=false;
```

释放积雪效果

```ts
viewer.Weather.snowCover.destroy();
```



### 8、三维注记——示例代码

- 中国省级注记：LabelGeojsonLayer

默认样式为：

```ts
  //默认样式
  private defaultStyleObject:any={
    show:false,
    minLevel:3,
    maxLevel:5,
    weight:2,
    offset:-15,
    fontColor:"#EEEEEE",
    fontAlpha:1,
    fontFamily: "黑体",
    fontSize:16,
    labelField:"tsmc",
    filterField:"tsmc",
    excludeValue:"北京,北京市,中华人民共和国",
    outlineColor:"#000000",
    outlineWidth:2,
    imgUrl:'img/style/city2.png',
    imgWidth:20,
    imgHeight:20,
    children:[
      {
        weight:5,
        offset:-15,
        fontColor:"#ff0000",
        fontSize:16,
        filterField:"tsmc",
        includeValue:'北京',
        excludeValue:undefined,
        imgUrl:'img/style/star.png',
        imgWidth:20,
        imgHeight:20,
      },
      {
        weight:3,
        offset:-15,
        fontColor:"#EEEEEE",
        fontSize:16,
        fontAlpha:1,
        fontFamily: "黑体",
        filterField:"tsmc",
        includeValue:'北京市',
        excludeValue:undefined,
        imgUrl:'img/style/city1.png',
        imgWidth:20,
        imgHeight:20,
      },
      {
        weight:5,
        offset:-15,
        fontColor:"#EEEEEE",
        fontSize:16,
        fontFamily: "黑体",
        filterField:"tsmc",
        includeValue:'中华人民共和国',
        excludeValue:undefined,
        imgUrl:'',
      },
      {
        weight:3,
        offset:-15,
        fontColor:"#EEEEEE",
        fontSize:18,
        fontAlpha:1,
        fontFamily: "黑体",
        filterField:"tsmc",
        includeValue:'北京市',
        excludeValue:undefined,
        imgUrl:'img/style/city1.png',
        imgWidth:20,
        imgHeight:20,
      },
    ]
  };
```

加载中国省级注记：

```ts
import { XViewer,LabelGeojsonLayer } from 'xgis-cesium-mars3d'; 
//加载中国省级行政区矢量注记
const labelLayer=new LabelGeojsonLayer('chinaPlaces','https://zorrowm.github.io/data/poi/chinaProvince.json',defaultStyleObject);
        labelLayer.attr={
          type:'注记',
          layerID:'chinaPlaces',
          layerName:'中国地名',
          kind:'geojson'
        }
 xviewer.addLayer(labelLayer,true);
```


- 世界注记 （mvt矢量切片）

矢量切片数据源：https://zorrowm.github.io/data/mvt3d/world/countryName/metadata.json

```ts
const vtTileView=new VTileView(viewer,"https://zorrowm.github.io/data/mvt3d/world/countryName/metadata.json",{
          "countryName":{
            show:true,
            minLevel:0,
            maxLevel:4,
            weight:10,
            offset:0,
            fontColor:"#FFFFFF",
            fontAlpha:1,
            fontFamily: "黑体",
            fontSize:16,
            labelField:"name",
            filterField:"name",
            excludeValue:"中国",
            outlineColor:"#000000",
            outlineWidth:5,
            outlineAlpha:0.5
          }
        },"图层ID",{});//最后一个参数为图层属性，可空  
```

- 打开关闭注记显示代码

根据图层ID，获取对应图层

```ts
            //获取图层ID
            const layerIDvt = layer.layerID;
            if(layerIDvt)
            {
              const lyr = xviewer.getLayer(layerIDvt);
              if (lyr){
                lyr.show = visible;
                if(lyr.delegate.imageryProvider)//layer.kind==='mvt'
                lyr.delegate.imageryProvider.show(visible)
              } 
            }
```




## 版权声明

>   xgis-cesium-mars3d是基于mars3d-cesium扩展的三维GIS开发框架库
>
>   版权所有 (c) 2025-2030  保留所有权利。
>
>   开发作者：zorrowm@126.com
>
>   NPM地址：https://www.npmjs.com/package/xgis-cesium-mars3d
>
>   授权声明：
>
>   1.允许免费在非商业项目中使用，需保留授权信息输出和版权logo；
>
>   2.未经商业授权的免费使用中的出现任何问题，我方无需负责；
>
>   3.我方只对商业授权版本用户提供技术支持；
>
>   4.我方保留对此版权信息的最终解释权。
>
>   未经授权，禁止对包篡改和移除版权声明输出！
>



