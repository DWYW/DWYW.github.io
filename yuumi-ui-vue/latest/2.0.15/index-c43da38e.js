import{_ as g,r as d,o as i,c as a,b as u,d as e,w as s,f as t,F as m,a as o,t as p,e as f,u as y,g as _}from"./index-7efb2957.js";const v={};function h(c,l){const r=d("YuumiButton");return i(),a(m,null,[u("div",null,[e(r,{style:{margin:"0 10px 10px 0"}},{default:s(()=>[...l[0]||(l[0]=[t(" 默认按钮 ",-1)])]),_:1})]),u("div",null,[(i(),a(m,null,o(["primary","success","danger","warn"],n=>e(r,{key:n,theme:n,style:{margin:"0 10px 10px 0"}},{default:s(()=>[t(p(n)+" button ",1)]),_:2},1032,["theme"])),64))]),u("div",null,[(i(),a(m,null,o(["primary","success","danger","warn"],n=>e(r,{key:n,type:n,plain:"",style:{margin:"0 10px 10px 0"}},{default:s(()=>[t(p(n)+" plain ",1)]),_:2},1032,["type"])),64))])],64)}const B=g(v,[["render",h]]),Y=`<template>
  <div>
    <YuumiButton style="margin: 0 10px 10px 0"> 默认按钮 </YuumiButton>
  </div>
  <div>
    <YuumiButton
      v-for="theme in ['primary', 'success', 'danger', 'warn']"
      :key="theme"
      :theme="theme"
      style="margin: 0 10px 10px 0"
    >
      {{ theme }} button
    </YuumiButton>
  </div>
  <div>
    <YuumiButton
      v-for="theme in ['primary', 'success', 'danger', 'warn']"
      :key="theme"
      :type="theme"
      plain
      style="margin: 0 10px 10px 0"
    >
      {{ theme }} plain
    </YuumiButton>
  </div>
</template>
`,w={};function k(c,l){const r=d("YuumiButton");return i(),a(m,null,o(["xl","lg","md","sm","xm"],n=>e(r,{key:n,size:n,style:{margin:"0 10px 10px 0"}},{default:s(()=>[t(" size "+p(n),1)]),_:2},1032,["size"])),64)}const b=g(w,[["render",k]]),E=`<template>
  <YuumiButton
    v-for="size in ['xl', 'lg', 'md', 'sm', 'xm']"
    :key="size"
    :size="size"
    style="margin: 0 10px 10px 0"
  >
    size {{ size }}
  </YuumiButton>
</template>
`,z={};function $(c,l){const r=d("YuumiButton");return i(),a(m,null,[e(r,{splash:"",style:{margin:"0 10px 10px 0"}},{default:s(()=>[...l[0]||(l[0]=[t(" 默认按钮 ",-1)])]),_:1}),u("div",null,[(i(),a(m,null,o(["primary","success","danger","warn"],n=>e(r,{key:n,theme:n,splash:"",style:{margin:"0 10px 10px 0"}},{default:s(()=>[t(p(n)+" button ",1)]),_:2},1032,["theme"])),64))]),u("div",null,[(i(),a(m,null,o(["primary","success","danger","warn"],n=>e(r,{key:n,theme:n,plain:"",splash:"",style:{margin:"0 10px 10px 0"}},{default:s(()=>[t(p(n)+" plain ",1)]),_:2},1032,["theme"])),64))])],64)}const C=g(z,[["render",$]]),S=`<template>
  <YuumiButton splash style="margin: 0 10px 10px 0"> 默认按钮 </YuumiButton>
  <div>
    <YuumiButton
      v-for="theme in ['primary', 'success', 'danger', 'warn']"
      :key="theme"
      :theme="theme"
      splash
      style="margin: 0 10px 10px 0"
    >
      {{ theme }} button
    </YuumiButton>
  </div>
  <div>
    <YuumiButton
      v-for="theme in ['primary', 'success', 'danger', 'warn']"
      :key="theme"
      :theme="theme"
      plain
      splash
      style="margin: 0 10px 10px 0"
    >
      {{ theme }} plain
    </YuumiButton>
  </div>
</template>
`,N={};function V(c,l){const r=d("YuumiButton");return i(),a(m,null,[e(r,{disabled:"",style:{margin:"0 10px 10px 0"}},{default:s(()=>[...l[0]||(l[0]=[t(" 默认按钮 ",-1)])]),_:1}),u("div",null,[(i(),a(m,null,o(["primary","success","danger","warn"],n=>e(r,{key:n,theme:n,disabled:"",style:{margin:"0 10px 10px 0"}},{default:s(()=>[t(p(n)+" button ",1)]),_:2},1032,["theme"])),64))]),u("div",null,[(i(),a(m,null,o(["primary","success","danger","warn"],n=>e(r,{key:n,theme:n,plain:"",disabled:"",style:{margin:"0 10px 10px 0"}},{default:s(()=>[t(p(n)+" plain ",1)]),_:2},1032,["theme"])),64))])],64)}const D=g(N,[["render",V]]),F=`<template>
  <YuumiButton disabled style="margin: 0 10px 10px 0"> 默认按钮 </YuumiButton>
  <div>
    <YuumiButton
      v-for="theme in ['primary', 'success', 'danger', 'warn']"
      :key="theme"
      :theme="theme"
      disabled
      style="margin: 0 10px 10px 0"
    >
      {{ theme }} button
    </YuumiButton>
  </div>
  <div>
    <YuumiButton
      v-for="theme in ['primary', 'success', 'danger', 'warn']"
      :key="theme"
      :theme="theme"
      plain
      disabled
      style="margin: 0 10px 10px 0"
    >
      {{ theme }} plain
    </YuumiButton>
  </div>
</template>
`,L={};function T(c,l){const r=d("YuumiButton");return i(),a(m,null,[e(r,{round:"",style:{margin:"0 10px 10px 0"}},{default:s(()=>[...l[0]||(l[0]=[t(" 默认按钮 ",-1)])]),_:1}),u("div",null,[(i(),a(m,null,o(["primary","success","danger","warn"],n=>e(r,{key:n,theme:n,round:"",style:{margin:"0 10px 10px 0"}},{default:s(()=>[t(p(n)+" button ",1)]),_:2},1032,["theme"])),64))]),u("div",null,[(i(),a(m,null,o(["primary","success","danger","warn"],n=>e(r,{key:n,theme:n,plain:"",round:"",style:{margin:"0 10px 10px 0"}},{default:s(()=>[t(p(n)+" plain ",1)]),_:2},1032,["theme"])),64))]),e(r,{circle:"",style:{margin:"0 10px 10px 0"}},{default:s(()=>[...l[1]||(l[1]=[t(" 默 ",-1)])]),_:1}),u("div",null,[(i(),a(m,null,o(["primary","success","danger","warn"],n=>e(r,{key:n,theme:n,circle:"",style:{margin:"0 10px 10px 0"}},{default:s(()=>[t(p(n.slice(0,1)),1)]),_:2},1032,["theme"])),64))]),u("div",null,[(i(),a(m,null,o(["primary","success","danger","warn"],n=>e(r,{key:n,theme:n,plain:"",circle:"",style:{margin:"0 10px 10px 0"}},{default:s(()=>[t(p(n.slice(0,1)),1)]),_:2},1032,["theme"])),64))])],64)}const j=g(L,[["render",T]]),q=`<template>
  <YuumiButton round style="margin: 0 10px 10px 0"> 默认按钮 </YuumiButton>
  <div>
    <YuumiButton
      v-for="theme in ['primary', 'success', 'danger', 'warn']"
      :key="theme"
      :theme="theme"
      round
      style="margin: 0 10px 10px 0"
    >
      {{ theme }} button
    </YuumiButton>
  </div>
  <div>
    <YuumiButton
      v-for="theme in ['primary', 'success', 'danger', 'warn']"
      :key="theme"
      :theme="theme"
      plain
      round
      style="margin: 0 10px 10px 0"
    >
      {{ theme }} plain
    </YuumiButton>
  </div>

  <YuumiButton circle style="margin: 0 10px 10px 0"> 默 </YuumiButton>
  <div>
    <YuumiButton
      v-for="theme in ['primary', 'success', 'danger', 'warn']"
      :key="theme"
      :theme="theme"
      circle
      style="margin: 0 10px 10px 0"
    >
      {{ theme.slice(0, 1) }}
    </YuumiButton>
  </div>
  <div>
    <YuumiButton
      v-for="theme in ['primary', 'success', 'danger', 'warn']"
      :key="theme"
      :theme="theme"
      plain
      circle
      style="margin: 0 10px 10px 0"
    >
      {{ theme.slice(0, 1) }}
    </YuumiButton>
  </div>
</template>
`,A={class:"markdown-body"},H={},I="",J=f({__name:"index",setup(c,{expose:l}){return l({frontmatter:{},excerpt:void 0}),(r,n)=>{const x=d("example-preview");return i(),a("div",A,[n[0]||(n[0]=u("h3",null,"基本用法",-1)),n[1]||(n[1]=u("p",null,[t("theme 可选值为 "),u("code",{class:""},"primary"),t("、 "),u("code",{class:""},"success"),t("、 "),u("code",{class:""},"warn"),t("、 "),u("code",{class:""},"danger"),t("。")],-1)),e(x,{code:y(Y)},{default:s(()=>[e(B)]),_:1},8,["code"]),n[2]||(n[2]=_('<h3>大小设置</h3><p>可选值为 <code class="">xl</code>、 <code class="">lg</code>、 <code class="">md</code>、 <code class="">sm</code>、 <code class="">xm</code>，默认值为 <code class="">md</code>。</p>',2)),e(x,{code:y(E)},{default:s(()=>[e(b)]),_:1},8,["code"]),n[3]||(n[3]=u("h3",null,"开启点击效果",-1)),n[4]||(n[4]=u("p",null,[t("通过 "),u("code",{class:""},"splash"),t(" 开启")],-1)),e(x,{code:y(S)},{default:s(()=>[e(C)]),_:1},8,["code"]),n[5]||(n[5]=u("h3",null,"禁用状态",-1)),e(x,{code:y(F)},{default:s(()=>[e(D)]),_:1},8,["code"]),n[6]||(n[6]=u("h3",null,"圆角和圆形",-1)),n[7]||(n[7]=u("p",null,[t("通过 "),u("code",{class:""},"round"),t(" 和 "),u("code",{class:""},"circle"),t(" 设置。")],-1)),e(x,{code:y(q)},{default:s(()=>[e(j)]),_:1},8,["code"])])}}});export{J as default,I as excerpt,H as frontmatter};
