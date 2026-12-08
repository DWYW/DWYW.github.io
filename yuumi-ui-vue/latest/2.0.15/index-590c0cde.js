import{_ as g,r as i,o as x,c as f,d as l,b as r,t as b,F as h,h as C,a as V,f as y,w as m,e as w,u as c,g as k}from"./index-7efb2957.js";const I={data(){return{value:""}},methods:{onChange(p){console.log(p)}}};function _(p,e,s,o,n,a){const t=i("YuumiInput");return x(),f(h,null,[l(t,{modelValue:n.value,"onUpdate:modelValue":e[0]||(e[0]=u=>n.value=u),placeholder:"请输入",style:{margin:"0 10px 10px 0"},onChange:a.onChange},null,8,["modelValue","onChange"]),r("div",null,"输入的内容为："+b(n.value),1)],64)}const B=g(I,[["render",_]]),E=`<template>
  <YuumiInput
    v-model="value"
    placeholder="请输入"
    style="margin: 0 10px 10px 0"
    @change="onChange"
  />
  <div>输入的内容为：{{ value }}</div>
</template>
<script>
export default {
  data() {
    return {
      value: ""
    }
  },
  methods: {
    onChange(e) {
      console.log(e)
    }
  }
}
<\/script>
`,U={data(){return{value:""}}};function z(p,e,s,o,n,a){const t=i("YuumiInput");return x(),C(t,{modelValue:n.value,"onUpdate:modelValue":e[0]||(e[0]=u=>n.value=u),placeholder:"请输入","auto-focus":""},null,8,["modelValue"])}const S=g(U,[["render",z]]),G=`<template>
  <YuumiInput v-model="value" placeholder="请输入" auto-focus />
</template>

<script>
export default {
  data() {
    return {
      value: ""
    }
  }
}
<\/script>
`,N={data(){return{value:"这是一段超出长度的文字"}}};function F(p,e,s,o,n,a){const t=i("YuumiInput");return x(),f(h,null,[l(t,{modelValue:n.value,"onUpdate:modelValue":e[0]||(e[0]=u=>n.value=u),placeholder:"maxlength = 5",maxlength:5},null,8,["modelValue"]),r("div",null,"输入的内容为："+b(n.value),1)],64)}const R=g(N,[["render",F]]),D=`<template>
  <YuumiInput v-model="value" placeholder="maxlength = 5" :maxlength="5" />

  <div>输入的内容为：{{ value }}</div>
</template>
<script>
export default {
  data() {
    return {
      value: "这是一段超出长度的文字"
    }
  }
}
<\/script>
`,L={data(){return{value:""}}};function A(p,e,s,o,n,a){const t=i("YuumiInput");return x(),f(h,null,V(["xl","lg","md","sm","xm"],u=>l(t,{key:u,modelValue:n.value,"onUpdate:modelValue":e[0]||(e[0]=v=>n.value=v),placeholder:"请输入",style:{margin:"0 10px 10px 0"},size:u},null,8,["modelValue","size"])),64)}const M=g(L,[["render",A]]),T=`<template>
  <template v-for="size in ['xl', 'lg', 'md', 'sm', 'xm']" :key="size">
    <YuumiInput v-model="value" placeholder="请输入" style="margin: 0 10px 10px 0" :size="size" />
  </template>
</template>

<script>
export default {
  data() {
    return {
      value: ""
    }
  }
}
<\/script>
`,j={};function q(p,e){const s=i("YuumiInput");return x(),f("div",null,[l(s,{placeholder:"disabled",style:{margin:"0 10px 10px 0"},disabled:""})])}const H=g(j,[["render",q]]),J=`<template>
  <div>
    <YuumiInput placeholder="disabled" style="margin: 0 10px 10px 0" disabled />
  </div>
</template>
`,K={};function O(p,e){const s=i("YuumiInput");return x(),f("div",null,[l(s,{placeholder:"readonly",style:{margin:"0 10px 10px 0"},readonly:""})])}const P=g(K,[["render",O]]),Q=`<template>
  <div>
    <YuumiInput placeholder="readonly" style="margin: 0 10px 10px 0" readonly />
  </div>
</template>
`,W={data(){return{value1:"只能输入数字",value2:"2222",value3:"",value4:""}},computed:{onlyNumber(){return/^\d+$/},excludeNumber(){return p=>/^[^\d]+$/.test(p)},notBlank(){return/^\S*$/}}};function X(p,e,s,o,n,a){const t=i("YuumiInput");return x(),f(h,null,[l(t,{modelValue:n.value1,"onUpdate:modelValue":e[0]||(e[0]=u=>n.value1=u),placeholder:"只能输入数字",limit:a.onlyNumber,style:{margin:"0 10px 10px 0"}},null,8,["modelValue","limit"]),r("span",null,b(n.value1),1),e[4]||(e[4]=y()),e[5]||(e[5]=r("br",null,null,-1)),l(t,{modelValue:n.value2,"onUpdate:modelValue":e[1]||(e[1]=u=>n.value2=u),placeholder:"不能输入数字",limit:a.excludeNumber,style:{margin:"0 10px 10px 0"}},null,8,["modelValue","limit"]),r("span",null,b(n.value2),1),e[6]||(e[6]=y()),e[7]||(e[7]=r("br",null,null,-1)),l(t,{modelValue:n.value3,"onUpdate:modelValue":e[2]||(e[2]=u=>n.value3=u),placeholder:"不能输入空白字符",limit:a.notBlank,style:{margin:"0 10px 10px 0"}},null,8,["modelValue","limit"]),r("span",null,b(n.value3),1),e[8]||(e[8]=y()),e[9]||(e[9]=r("br",null,null,-1)),l(t,{modelValue:n.value4,"onUpdate:modelValue":e[3]||(e[3]=u=>n.value4=u),placeholder:"不能输入空白字符",trim:"",style:{margin:"0 10px 10px 0"}},null,8,["modelValue"]),r("span",null,b(n.value4),1),e[10]||(e[10]=y()),e[11]||(e[11]=r("br",null,null,-1))],64)}const Z=g(W,[["render",X]]),$=`<template>
  <YuumiInput
    v-model="value1"
    placeholder="只能输入数字"
    :limit="onlyNumber"
    style="margin: 0 10px 10px 0"
  />
  <span>{{ value1 }}</span> <br />

  <YuumiInput
    v-model="value2"
    placeholder="不能输入数字"
    :limit="excludeNumber"
    style="margin: 0 10px 10px 0"
  />
  <span>{{ value2 }}</span> <br />

  <YuumiInput
    v-model="value3"
    placeholder="不能输入空白字符"
    :limit="notBlank"
    style="margin: 0 10px 10px 0"
  />
  <span>{{ value3 }}</span> <br />

  <YuumiInput v-model="value4" placeholder="不能输入空白字符" trim style="margin: 0 10px 10px 0" />
  <span>{{ value4 }}</span> <br />
</template>

<script>
export default {
  data() {
    return {
      value1: "只能输入数字",
      value2: "2222",
      value3: "",
      value4: ""
    }
  },
  computed: {
    onlyNumber() {
      return /^\\d+$/
    },
    excludeNumber() {
      return value => /^[^\\d]+$/.test(value)
    },
    notBlank() {
      return /^\\S*$/
    }
  }
}
<\/script>
`,ee={data(){return{value:"这是一段测试文字"}},methods:{onClear(p){console.log("onclear",p)}}};function ne(p,e,s,o,n,a){const t=i("YuumiInput");return x(),C(t,{modelValue:n.value,"onUpdate:modelValue":e[0]||(e[0]=u=>n.value=u),placeholder:"一键清除",clearable:"",style:{width:"100%"},onClear:a.onClear},null,8,["modelValue","onClear"])}const le=g(ee,[["render",ne]]),oe=`<template>
  <YuumiInput
    v-model="value"
    placeholder="一键清除"
    clearable
    style="width: 100%"
    @clear="onClear"
  />
</template>
<script>
export default {
  data() {
    return {
      value: "这是一段测试文字"
    }
  },
  methods: {
    onClear(e) {
      console.log("onclear", e)
    }
  }
}
<\/script>
`,te={data(){return{mobile:"",keyword:"",type:"Google"}},methods:{onChange(p){console.log("onchange",p)}}};function ue(p,e,s,o,n,a){const t=i("YuumiInput"),u=i("YuumiIcon"),v=i("YuumiButton"),Y=i("YuumiSelect");return x(),f(h,null,[l(t,{modelValue:n.mobile,"onUpdate:modelValue":e[0]||(e[0]=d=>n.mobile=d),style:{margin:"0 10px 10px 0"},placeholder:"keyword","prefix-icon":"line-mobile",onChange:a.onChange},null,8,["modelValue","onChange"]),l(t,{modelValue:n.keyword,"onUpdate:modelValue":e[1]||(e[1]=d=>n.keyword=d),style:{margin:"0 10px 10px 0"},placeholder:"keyword","suffix-icon":"line-search",onChange:a.onChange},null,8,["modelValue","onChange"]),l(t,{modelValue:n.keyword,"onUpdate:modelValue":e[2]||(e[2]=d=>n.keyword=d),style:{margin:"0 10px 10px 0",width:"100%"},placeholder:"keyword",onChange:a.onChange},{suffix:m(()=>[l(v,{style:{"line-height":"0","border-top-left-radius":"0px","border-bottom-left-radius":"0px"},type:"primary",round:""},{default:m(()=>[l(u,{icon:"line-search",style:{"font-size":"16px"}})]),_:1})]),_:1},8,["modelValue","onChange"]),l(t,{modelValue:n.keyword,"onUpdate:modelValue":e[4]||(e[4]=d=>n.keyword=d),style:{margin:"0 10px 10px 0",width:"100%"},placeholder:"keyword",onChange:a.onChange},{prefix:m(()=>[l(Y,{modelValue:n.type,"onUpdate:modelValue":e[3]||(e[3]=d=>n.type=d),style:{"border-right":"none","border-color":"var(--color-border)",background:"#f5f5f5",display:"table","border-top-right-radius":"0px","border-bottom-right-radius":"0px"},options:[{label:"百度",value:"百度"},{label:"Google",value:"Google"}]},null,8,["modelValue"])]),suffix:m(()=>[l(v,{style:{"border-top-left-radius":"0px","border-bottom-left-radius":"0px"},type:"primary"},{default:m(()=>[l(u,{icon:"line-search",style:{"font-size":"16px"}})]),_:1})]),_:1},8,["modelValue","onChange"])],64)}const re=g(te,[["render",ue]]),ae=`<template>
  <YuumiInput
    v-model="mobile"
    style="margin: 0 10px 10px 0"
    placeholder="keyword"
    prefix-icon="line-mobile"
    @change="onChange"
  />

  <YuumiInput
    v-model="keyword"
    style="margin: 0 10px 10px 0"
    placeholder="keyword"
    suffix-icon="line-search"
    @change="onChange"
  />

  <YuumiInput
    v-model="keyword"
    style="margin: 0 10px 10px 0; width: 100%"
    placeholder="keyword"
    @change="onChange"
  >
    <template #suffix>
      <YuumiButton style="line-height: 0;border-top-left-radius: 0px; border-bottom-left-radius: 0px;" type="primary" round>
        <YuumiIcon icon="line-search" style="font-size: 16px" />
      </YuumiButton>
    </template>
  </YuumiInput>

  <YuumiInput
    v-model="keyword"
    style="margin: 0 10px 10px 0; width: 100%"
    placeholder="keyword"
    @change="onChange"
  >
    <template #prefix>
      <YuumiSelect
        v-model="type"
        style="
          border-right: none;
          border-color: var(--color-border);
          background: #f5f5f5;
          display: table;
          border-top-right-radius: 0px;
          border-bottom-right-radius: 0px;
        "
        :options="[
          { label: '百度', value: '百度' },
          { label: 'Google', value: 'Google' }
        ]"
      />
    </template>

    <template #suffix>
      <YuumiButton style="border-top-left-radius: 0px; border-bottom-left-radius: 0px;" type="primary">
        <YuumiIcon icon="line-search" style="font-size: 16px" />
      </YuumiButton>
    </template>
  </YuumiInput>
</template>

<script>
export default {
  data() {
    return {
      mobile: "",
      keyword: "",
      type: "Google"
    }
  },
  methods: {
    onChange(e) {
      console.log("onchange", e)
    }
  }
}
<\/script>
`,de={data(){return{value:"",mobile:"",keyword:"",type:"Google"}},methods:{onChange(p){console.log("onchange",p)}}};function pe(p,e,s,o,n,a){const t=i("YuumiInput"),u=i("YuumiIcon"),v=i("YuumiButton"),Y=i("YuumiSelect");return x(),f(h,null,[l(t,{modelValue:n.value,"onUpdate:modelValue":e[0]||(e[0]=d=>n.value=d),style:{margin:"0 10px 10px 0"},placeholder:"keyword",round:"",onChange:a.onChange},null,8,["modelValue","onChange"]),l(t,{modelValue:n.mobile,"onUpdate:modelValue":e[1]||(e[1]=d=>n.mobile=d),style:{margin:"0 10px 10px 0"},placeholder:"keyword","prefix-icon":"line-mobile",round:"",onChange:a.onChange},null,8,["modelValue","onChange"]),l(t,{modelValue:n.keyword,"onUpdate:modelValue":e[2]||(e[2]=d=>n.keyword=d),style:{margin:"0 10px 10px 0"},placeholder:"keyword","suffix-icon":"line-search",round:"",onChange:a.onChange},null,8,["modelValue","onChange"]),l(t,{modelValue:n.keyword,"onUpdate:modelValue":e[3]||(e[3]=d=>n.keyword=d),style:{margin:"0 10px 10px 0",width:"100%"},placeholder:"keyword",round:"",onChange:a.onChange},{suffix:m(()=>[l(v,{style:{"line-height":"0","border-top-left-radius":"0px","border-bottom-left-radius":"0px"},type:"primary",round:""},{default:m(()=>[l(u,{icon:"line-search",style:{"font-size":"16px"}})]),_:1})]),_:1},8,["modelValue","onChange"]),l(t,{modelValue:n.keyword,"onUpdate:modelValue":e[5]||(e[5]=d=>n.keyword=d),style:{margin:"0 10px 10px 0",width:"100%"},placeholder:"keyword",round:"",onChange:a.onChange},{prefix:m(()=>[l(Y,{modelValue:n.type,"onUpdate:modelValue":e[4]||(e[4]=d=>n.type=d),style:{"border-right":"none","border-color":"var(--color-border)",background:"#f5f5f5",display:"table","border-radius":"80px","border-top-right-radius":"0px","border-bottom-right-radius":"0px"},options:[{label:"百度",value:"百度"},{label:"Google",value:"Google"}]},null,8,["modelValue"])]),suffix:m(()=>[l(v,{style:{"border-top-left-radius":"0px","border-bottom-left-radius":"0px"},type:"primary",round:""},{default:m(()=>[l(u,{icon:"line-search",style:{"font-size":"16px"}})]),_:1})]),_:1},8,["modelValue","onChange"])],64)}const me=g(de,[["render",pe]]),ie=`<template>
  <YuumiInput
    v-model="value"
    style="margin: 0 10px 10px 0"
    placeholder="keyword"
    round
    @change="onChange"
  />

  <YuumiInput
    v-model="mobile"
    style="margin: 0 10px 10px 0"
    placeholder="keyword"
    prefix-icon="line-mobile"
    round
    @change="onChange"
  />

  <YuumiInput
    v-model="keyword"
    style="margin: 0 10px 10px 0"
    placeholder="keyword"
    suffix-icon="line-search"
    round
    @change="onChange"
  />

  <YuumiInput
    v-model="keyword"
    style="margin: 0 10px 10px 0; width: 100%"
    placeholder="keyword"
    round
    @change="onChange"
  >
    <template #suffix>
      <YuumiButton style="line-height: 0; border-top-left-radius: 0px; border-bottom-left-radius: 0px;" type="primary" round>
        <YuumiIcon icon="line-search" style="font-size: 16px" />
      </YuumiButton>
    </template>
  </YuumiInput>

  <YuumiInput
    v-model="keyword"
    style="margin: 0 10px 10px 0; width: 100%"
    placeholder="keyword"
    round
    @change="onChange"
  >
    <template #prefix>
      <YuumiSelect
        v-model="type"
        style="
          border-right: none;
          border-color: var(--color-border);
          background: #f5f5f5;
          display: table;
          border-radius: 80px;
          border-top-right-radius: 0px;
          border-bottom-right-radius: 0px;
        "
        :options="[
          { label: '百度', value: '百度' },
          { label: 'Google', value: 'Google' }
        ]"
      />
    </template>

    <template #suffix>
      <YuumiButton style="border-top-left-radius: 0px; border-bottom-left-radius: 0px;" type="primary" round>
        <YuumiIcon icon="line-search" style="font-size: 16px" />
      </YuumiButton>
    </template>
  </YuumiInput>
</template>

<script>
export default {
  data() {
    return {
      value: "",
      mobile: "",
      keyword: "",
      type: "Google"
    }
  },
  methods: {
    onChange(e) {
      console.log("onchange", e)
    }
  }
}
<\/script>
`,se={class:"markdown-body"},ce={},ge="",ye=w({__name:"index",setup(p,{expose:e}){return e({frontmatter:{},excerpt:void 0}),(s,o)=>{const n=i("example-preview");return x(),f("div",se,[o[0]||(o[0]=r("h3",null,"基本用法",-1)),l(n,{code:c(E)},{default:m(()=>[l(B)]),_:1},8,["code"]),o[1]||(o[1]=r("h3",null,"自动获取焦点 autoFocus",-1)),l(n,{code:c(G)},{default:m(()=>[l(S)]),_:1},8,["code"]),o[2]||(o[2]=r("h3",null,"设置最大输入长度 maxlength",-1)),l(n,{code:c(D)},{default:m(()=>[l(R)]),_:1},8,["code"]),o[3]||(o[3]=k('<h3>大小设置 size</h3><p>可选值 <code class="">xl</code>、<code class="">lg</code>、<code class="">md</code>、<code class="">sm</code>、<code class="">xm</code>，默认为 <code class="">md</code>。</p>',2)),l(n,{code:c(T)},{default:m(()=>[l(M)]),_:1},8,["code"]),o[4]||(o[4]=r("h3",null,"禁用 disabled",-1)),l(n,{code:c(J)},{default:m(()=>[l(H)]),_:1},8,["code"]),o[5]||(o[5]=r("h3",null,"只读 readonly",-1)),l(n,{code:c(Q)},{default:m(()=>[l(P)]),_:1},8,["code"]),o[6]||(o[6]=r("h3",null,"限制输入 limit",-1)),l(n,{code:c($)},{default:m(()=>[l(Z)]),_:1},8,["code"]),o[7]||(o[7]=r("h3",null,"一键清除",-1)),l(n,{code:c(oe)},{default:m(()=>[l(le)]),_:1},8,["code"]),o[8]||(o[8]=r("h3",null,"插槽使用",-1)),o[9]||(o[9]=r("p",null,[y("使用 "),r("code",{class:""},"prefixIcon"),y(", "),r("code",{class:""},"suffixIcon"),y(", "),r("code",{class:""},"prefix"),y(", "),r("code",{class:""},"suffix"),y(" 插槽实现更多功能")],-1)),l(n,{code:c(ae)},{default:m(()=>[l(re)]),_:1},8,["code"]),o[10]||(o[10]=r("h3",null,"圆角",-1)),l(n,{code:c(ie)},{default:m(()=>[l(me)]),_:1},8,["code"])])}}});export{ye as default,ge as excerpt,ce as frontmatter};
