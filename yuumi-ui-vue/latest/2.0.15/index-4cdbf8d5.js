import{_ as b,e as s,r as i,o as u,c as p,b as n,d as o,F as y,w as v,u as f,f as x,g as $}from"./index-7efb2957.js";const h=s({data(){return{ratio:"1.07",image:"./images/demo.webp"}}}),_={style:{display:"flex","align-items":"center","margin-bottom":"10px"}},w={style:{width:"300px"}};function Y(t,e,g,a,d,c){const m=i("YuumiInput"),r=i("YuumiRatioImage");return u(),p(y,null,[n("div",_,[e[1]||(e[1]=n("span",null,"宽/高：",-1)),o(m,{modelValue:t.ratio,"onUpdate:modelValue":e[0]||(e[0]=l=>t.ratio=l),limit:/^\d+(\.\d*)?$/},null,8,["modelValue"])]),n("div",w,[o(r,{ratio:Number(t.ratio),image:t.image},null,8,["ratio","image"])])],64)}const I=b(h,[["render",Y]]),V=`<template>
  <div style="display: flex; align-items: center; margin-bottom: 10px">
    <span>宽/高：</span>

    <YuumiInput v-model="ratio" :limit="/^\\d+(\\.\\d*)?$/" />
  </div>

  <div style="width: 300px">
    <YuumiRatioImage :ratio="Number(ratio)" :image="image" />
  </div>
</template>

<script>
import { defineComponent } from "vue"

export default defineComponent({
  data() {
    return {
      ratio: "1.07",
      image: "./images/demo.webp"
    }
  }
})
<\/script>
`,F=s({data(){return{mode:"aspectFill",image:"./images/demo.webp"}},computed:{modeOptions(){return[{value:"scaleToFill",label:"scaleToFill"},{value:"aspectFit",label:"aspectFit"},{value:"aspectFill",label:"aspectFill"},{value:"top",label:"top"},{value:"bottom",label:"bottom"},{value:"center",label:"center"},{value:"left",label:"left"},{value:"right",label:"right"},{value:"top left",label:"top left"},{value:"top right",label:"top right"},{value:"bottom left",label:"bottom left"},{value:"bottom right",label:"bottom right"}]}}}),E={style:{display:"flex","align-items":"center","margin-bottom":"10px"}},C={style:{width:"300px","background-color":"#f5f5f5"}},R=["src"];function N(t,e,g,a,d,c){const m=i("YuumiSelect"),r=i("YuumiRatioImage");return u(),p(y,null,[n("div",E,[e[1]||(e[1]=n("span",null,"裁剪、缩放：",-1)),o(m,{modelValue:t.mode,"onUpdate:modelValue":e[0]||(e[0]=l=>t.mode=l),options:t.modeOptions},null,8,["modelValue","options"])]),n("div",C,[o(r,{image:t.image,mode:t.mode},null,8,["image","mode"])]),n("div",null,[e[2]||(e[2]=n("p",null,"原始图片",-1)),n("img",{src:t.image,style:{width:"100%",height:"auto"}},null,8,R)])],64)}const L=b(F,[["render",N]]),T=`<template>
  <div style="display: flex; align-items: center; margin-bottom: 10px">
    <span>裁剪、缩放：</span>

    <YuumiSelect v-model="mode" :options="modeOptions" />
  </div>

  <div style="width: 300px; background-color: #f5f5f5">
    <YuumiRatioImage :image="image" :mode="mode" />
  </div>

  <div>
    <p>原始图片</p>
    <img :src="image" style="width: 100%; height: auto" />
  </div>
</template>

<script>
import { defineComponent } from "vue"

export default defineComponent({
  data() {
    return {
      mode: "aspectFill",
      image: "./images/demo.webp"
    }
  },
  computed: {
    modeOptions() {
      return [
        { value: "scaleToFill", label: "scaleToFill" },
        { value: "aspectFit", label: "aspectFit" },
        { value: "aspectFill", label: "aspectFill" },
        { value: "top", label: "top" },
        { value: "bottom", label: "bottom" },
        { value: "center", label: "center" },
        { value: "left", label: "left" },
        { value: "right", label: "right" },
        { value: "top left", label: "top left" },
        { value: "top right", label: "top right" },
        { value: "bottom left", label: "bottom left" },
        { value: "bottom right", label: "bottom right" }
      ]
    }
  }
})
<\/script>
`,U=s({data(){return{radius:"8",image:"./images/demo.webp"}}}),k={style:{display:"flex","align-items":"center","margin-bottom":"10px"}},B={style:{width:"300px"}};function O(t,e,g,a,d,c){const m=i("YuumiInput"),r=i("YuumiRatioImage");return u(),p(y,null,[n("div",k,[e[1]||(e[1]=n("span",null,"圆角：",-1)),o(m,{modelValue:t.radius,"onUpdate:modelValue":e[0]||(e[0]=l=>t.radius=l),limit:/^\d*$/},null,8,["modelValue"])]),n("div",B,[o(r,{radius:Number(t.radius),image:t.image},null,8,["radius","image"])])],64)}const S=b(U,[["render",O]]),M=`<template>
  <div style="display: flex; align-items: center; margin-bottom: 10px">
    <span>圆角：</span>

    <YuumiInput v-model="radius" :limit="/^\\d*$/" />
  </div>

  <div style="width: 300px">
    <YuumiRatioImage :radius="Number(radius)" :image="image" />
  </div>
</template>

<script>
import { defineComponent } from "vue"

export default defineComponent({
  data() {
    return {
      radius: "8",
      image: "./images/demo.webp"
    }
  }
})
<\/script>
`,P=s({data(){return{avatar_default:"./images/avatar.webp",avatar:"./images/demo.webp"}}}),j={style:{overflow:"hidden"}},q={style:{display:"flex","align-items":"center","margin-bottom":"10px"}},z={style:{display:"flex","align-items":"center","margin-bottom":"10px"}},A={style:{width:"100px"}};function D(t,e,g,a,d,c){const m=i("YuumiInput"),r=i("YuumiRatioImage");return u(),p("div",j,[n("div",q,[e[2]||(e[2]=n("div",{style:{"margin-right":"10px"}},"默认头像",-1)),o(m,{modelValue:t.avatar_default,"onUpdate:modelValue":e[0]||(e[0]=l=>t.avatar_default=l)},null,8,["modelValue"])]),n("div",z,[e[3]||(e[3]=n("div",{style:{"margin-right":"10px"}},"显示头像",-1)),o(m,{modelValue:t.avatar,"onUpdate:modelValue":e[1]||(e[1]=l=>t.avatar=l)},null,8,["modelValue"])]),n("div",A,[o(r,{radius:16,image:t.avatar,"placeholder-image":t.avatar_default},null,8,["image","placeholder-image"])])])}const G=b(P,[["render",D]]),H=`<template>
  <div style="overflow: hidden">
    <div style="display: flex; align-items: center; margin-bottom: 10px">
      <div style="margin-right: 10px">默认头像</div>
      <YuumiInput v-model="avatar_default" />
    </div>

    <div style="display: flex; align-items: center; margin-bottom: 10px">
      <div style="margin-right: 10px">显示头像</div>
      <YuumiInput v-model="avatar" />
    </div>

    <div style="width: 100px">
      <YuumiRatioImage :radius="16" :image="avatar" :placeholder-image="avatar_default" />
    </div>
  </div>
</template>

<script>
import { defineComponent } from "vue"

export default defineComponent({
  data() {
    return {
      avatar_default: "./images/avatar.webp",
      avatar: "./images/demo.webp"
    }
  }
})
<\/script>
`,J=s({data(){return{image:"./images/demo.webp"}},methods:{onLoaded(t){console.log(t)},onError(t){console.log(t)}}}),K={style:{display:"flex","align-items":"center","margin-bottom":"10px"}},Q={style:{width:"300px"}};function W(t,e,g,a,d,c){const m=i("YuumiInput"),r=i("YuumiRatioImage");return u(),p(y,null,[n("div",K,[e[1]||(e[1]=n("span",null,"图片地址：",-1)),o(m,{modelValue:t.image,"onUpdate:modelValue":e[0]||(e[0]=l=>t.image=l)},null,8,["modelValue"])]),n("div",Q,[o(r,{image:t.image,onLoad:t.onLoaded,onError:t.onError},null,8,["image","onLoad","onError"])])],64)}const X=b(J,[["render",W]]),Z=`<template>
  <div style="display: flex; align-items: center; margin-bottom: 10px">
    <span>图片地址：</span>

    <YuumiInput v-model="image" />
  </div>

  <div style="width: 300px">
    <YuumiRatioImage :image="image" @load="onLoaded" @error="onError" />
  </div>
</template>

<script>
import { defineComponent } from "vue"

export default defineComponent({
  data() {
    return {
      image: "./images/demo.webp"
    }
  },
  methods: {
    onLoaded(e) {
      console.log(e)
    },
    onError(e) {
      console.log(e)
    }
  }
})
<\/script>
`,tt={class:"markdown-body"},nt={},ot="",at=s({__name:"index",setup(t,{expose:e}){return e({frontmatter:{},excerpt:void 0}),(g,a)=>{const d=i("example-preview");return u(),p("div",tt,[a[0]||(a[0]=n("h3",null,"基本用法",-1)),a[1]||(a[1]=n("p",null,"ratio 表示矩形的宽高比，默认为1。",-1)),o(d,{code:f(V)},{default:v(()=>[o(I)]),_:1},8,["code"]),a[2]||(a[2]=n("h3",null,"缩放与裁剪",-1)),a[3]||(a[3]=n("p",null,[x("默认为 "),n("code",{class:""},"aspectFill")],-1)),o(d,{code:f(T)},{default:v(()=>[o(L)]),_:1},8,["code"]),a[4]||(a[4]=$("<table><thead><tr><th>模式</th><th>值</th><th>说明</th></tr></thead><tbody><tr><td>缩放</td><td>scaleToFill</td><td>不保持纵横比缩放图片，使图片的宽高完全拉伸至填满元素</td></tr><tr><td>缩放</td><td>aspectFit</td><td>保持纵横比缩放图片，使图片的长边能完全显示出来。</td></tr><tr><td>缩放</td><td>aspectFill</td><td>保持纵横比缩放图片，只保证图片的短边能完全显示出来。</td></tr><tr><td>裁剪</td><td>top</td><td>不缩放图片，只显示图片的顶部区域</td></tr><tr><td>裁剪</td><td>bottom</td><td>不缩放图片，只显示图片的底部区域</td></tr><tr><td>裁剪</td><td>center</td><td>不缩放图片，只显示图片的中间区域</td></tr><tr><td>裁剪</td><td>left</td><td>不缩放图片，只显示图片的左边区域</td></tr><tr><td>裁剪</td><td>right</td><td>不缩放图片，只显示图片的右边区域</td></tr><tr><td>裁剪</td><td>top left</td><td>不缩放图片，只显示图片的左上边区域</td></tr><tr><td>裁剪</td><td>top right</td><td>不缩放图片，只显示图片的右上边区域</td></tr><tr><td>裁剪</td><td>bottom left</td><td>不缩放图片，只显示图片的左下边区域</td></tr><tr><td>裁剪</td><td>bottom right</td><td>不缩放图片，只显示图片的右下边区域</td></tr></tbody></table><h3>设置圆角</h3>",2)),o(d,{code:f(M)},{default:v(()=>[o(S)]),_:1},8,["code"]),a[5]||(a[5]=n("h3",null,"设置默认图",-1)),o(d,{code:f(H)},{default:v(()=>[o(G)]),_:1},8,["code"]),a[6]||(a[6]=n("h3",null,"事件监听",-1)),o(d,{code:f(Z)},{default:v(()=>[o(X)]),_:1},8,["code"])])}}});export{at as default,ot as excerpt,nt as frontmatter};
