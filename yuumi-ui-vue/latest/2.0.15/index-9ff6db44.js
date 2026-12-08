import{_ as h,r as p,o as x,c as g,d as u,w as l,f as s,F as C,b as d,t as v,a as b,h as f,e as Y,u as k,g as y}from"./index-7efb2957.js";const V={data(){return{value1:null,value2:null}},methods:{onchange(m){console.log(m)},consoleLog(m,e){console.log(m,e)}}};function q(m,e,c,i,n,a){const t=p("YuumiCheckbox");return x(),g(C,null,[u(t,{modelValue:n.value1,"onUpdate:modelValue":e[0]||(e[0]=o=>n.value1=o),unique:"香蕉",style:{margin:"0 10px 10px 0"},onChange:e[1]||(e[1]=o=>a.consoleLog(o,n.value1))},{default:l(()=>[...e[4]||(e[4]=[s(" 香蕉 ",-1)])]),_:1},8,["modelValue"]),u(t,{modelValue:n.value2,"onUpdate:modelValue":e[2]||(e[2]=o=>n.value2=o),unique:"苹果",style:{margin:"0 10px 10px 0"},onChange:e[3]||(e[3]=o=>a.consoleLog(o,n.value2))},{default:l(()=>[...e[5]||(e[5]=[s(" 苹果 ",-1)])]),_:1},8,["modelValue"])],64)}const L=h(V,[["render",q]]),G=`<template>
  <YuumiCheckbox
    v-model="value1"
    unique="香蕉"
    style="margin: 0 10px 10px 0"
    @change="consoleLog($event, value1)"
  >
    香蕉
  </YuumiCheckbox>
  <YuumiCheckbox
    v-model="value2"
    unique="苹果"
    style="margin: 0 10px 10px 0"
    @change="consoleLog($event, value2)"
  >
    苹果
  </YuumiCheckbox>
</template>

<script>
export default {
  data() {
    return {
      value1: null,
      value2: null
    }
  },
  methods: {
    onchange(e) {
      console.log(e)
    },
    consoleLog(detail, value) {
      console.log(detail, value)
    }
  }
}
<\/script>
`,B={data(){return{value:null}},methods:{consoleLog(m){console.log(m)}}};function A(m,e,c,i,n,a){const t=p("YuumiCheckbox");return x(),g(C,null,[u(t,{modelValue:n.value,"onUpdate:modelValue":e[0]||(e[0]=o=>n.value=o),size:"xl",unique:"香蕉",style:{margin:"0 10px 10px 0"},onChange:a.consoleLog},{default:l(()=>[...e[5]||(e[5]=[s(" 香蕉 ",-1)])]),_:1},8,["modelValue","onChange"]),u(t,{modelValue:n.value,"onUpdate:modelValue":e[1]||(e[1]=o=>n.value=o),size:"lg",unique:"苹果",style:{margin:"0 10px 10px 0"},onChange:a.consoleLog},{default:l(()=>[...e[6]||(e[6]=[s(" 苹果 ",-1)])]),_:1},8,["modelValue","onChange"]),u(t,{modelValue:n.value,"onUpdate:modelValue":e[2]||(e[2]=o=>n.value=o),size:"md",unique:"梨",style:{margin:"0 10px 10px 0"},onChange:a.consoleLog},{default:l(()=>[...e[7]||(e[7]=[s(" 梨 ",-1)])]),_:1},8,["modelValue","onChange"]),u(t,{modelValue:n.value,"onUpdate:modelValue":e[3]||(e[3]=o=>n.value=o),size:"sm",unique:"橘子",style:{margin:"0 10px 10px 0"},onChange:a.consoleLog},{default:l(()=>[...e[8]||(e[8]=[s(" 橘子 ",-1)])]),_:1},8,["modelValue","onChange"]),u(t,{modelValue:n.value,"onUpdate:modelValue":e[4]||(e[4]=o=>n.value=o),size:"xm",unique:"柚子",style:{margin:"0 10px 10px 0"},onChange:a.consoleLog},{default:l(()=>[...e[9]||(e[9]=[s(" 柚子 ",-1)])]),_:1},8,["modelValue","onChange"]),d("div",null,"是否选中："+v(n.value),1)],64)}const D=h(B,[["render",A]]),U=`<template>
  <YuumiCheckbox
    v-model="value"
    size="xl"
    unique="香蕉"
    style="margin: 0 10px 10px 0"
    @change="consoleLog"
  >
    香蕉
  </YuumiCheckbox>
  <YuumiCheckbox
    v-model="value"
    size="lg"
    unique="苹果"
    style="margin: 0 10px 10px 0"
    @change="consoleLog"
  >
    苹果
  </YuumiCheckbox>
  <YuumiCheckbox
    v-model="value"
    size="md"
    unique="梨"
    style="margin: 0 10px 10px 0"
    @change="consoleLog"
  >
    梨
  </YuumiCheckbox>
  <YuumiCheckbox
    v-model="value"
    size="sm"
    unique="橘子"
    style="margin: 0 10px 10px 0"
    @change="consoleLog"
  >
    橘子
  </YuumiCheckbox>
  <YuumiCheckbox
    v-model="value"
    size="xm"
    unique="柚子"
    style="margin: 0 10px 10px 0"
    @change="consoleLog"
  >
    柚子
  </YuumiCheckbox>
  <div>是否选中：{{ value }}</div>
</template>
<script>
export default {
  data() {
    return {
      value: null
    }
  },
  methods: {
    consoleLog(value) {
      console.log(value)
    }
  }
}
<\/script>
`,E={data(){return{value:!0}},methods:{consoleLog(m){console.log(m)}}};function z(m,e,c,i,n,a){const t=p("YuumiCheckbox");return x(),g(C,null,[u(t,{modelValue:n.value,"onUpdate:modelValue":e[0]||(e[0]=o=>n.value=o),disabled:"",unique:"香蕉",style:{margin:"0 10px 10px 0"},onChange:a.consoleLog},{default:l(()=>[...e[5]||(e[5]=[s(" 香蕉 ",-1)])]),_:1},8,["modelValue","onChange"]),u(t,{modelValue:n.value,"onUpdate:modelValue":e[1]||(e[1]=o=>n.value=o),disabled:"",unique:"苹果",style:{margin:"0 10px 10px 0"},onChange:a.consoleLog},{default:l(()=>[...e[6]||(e[6]=[s(" 苹果 ",-1)])]),_:1},8,["modelValue","onChange"]),u(t,{modelValue:n.value,"onUpdate:modelValue":e[2]||(e[2]=o=>n.value=o),disabled:"",unique:"梨",style:{margin:"0 10px 10px 0"},onChange:a.consoleLog},{default:l(()=>[...e[7]||(e[7]=[s(" 梨 ",-1)])]),_:1},8,["modelValue","onChange"]),u(t,{modelValue:n.value,"onUpdate:modelValue":e[3]||(e[3]=o=>n.value=o),disabled:"",unique:"橘子",style:{margin:"0 10px 10px 0"},onChange:a.consoleLog},{default:l(()=>[...e[8]||(e[8]=[s(" 橘子 ",-1)])]),_:1},8,["modelValue","onChange"]),u(t,{modelValue:n.value,"onUpdate:modelValue":e[4]||(e[4]=o=>n.value=o),disabled:"",unique:"柚子",style:{margin:"0 10px 10px 0"},onChange:a.consoleLog},{default:l(()=>[...e[9]||(e[9]=[s(" 柚子 ",-1)])]),_:1},8,["modelValue","onChange"]),d("div",null,"是否选中："+v(n.value),1)],64)}const w=h(E,[["render",z]]),_=`<template>
  <YuumiCheckbox
    v-model="value"
    disabled
    unique="香蕉"
    style="margin: 0 10px 10px 0"
    @change="consoleLog"
  >
    香蕉
  </YuumiCheckbox>
  <YuumiCheckbox
    v-model="value"
    disabled
    unique="苹果"
    style="margin: 0 10px 10px 0"
    @change="consoleLog"
  >
    苹果
  </YuumiCheckbox>
  <YuumiCheckbox
    v-model="value"
    disabled
    unique="梨"
    style="margin: 0 10px 10px 0"
    @change="consoleLog"
  >
    梨
  </YuumiCheckbox>
  <YuumiCheckbox
    v-model="value"
    disabled
    unique="橘子"
    style="margin: 0 10px 10px 0"
    @change="consoleLog"
  >
    橘子
  </YuumiCheckbox>
  <YuumiCheckbox
    v-model="value"
    disabled
    unique="柚子"
    style="margin: 0 10px 10px 0"
    @change="consoleLog"
  >
    柚子
  </YuumiCheckbox>
  <div>是否选中：{{ value }}</div>
</template>
<script>
export default {
  data() {
    return {
      value: true
    }
  },
  methods: {
    consoleLog(value) {
      console.log(value)
    }
  }
}
<\/script>
`,N={data(){return{value:null}},methods:{consoleLog(m){console.log(m)}}};function S(m,e,c,i,n,a){const t=p("YuumiCheckbox");return x(),g(C,null,[u(t,{modelValue:n.value,"onUpdate:modelValue":e[0]||(e[0]=o=>n.value=o),unique:"设置",style:{margin:"0 10px 10px 0"},"checked-icon":{icon:"flat-lock"},"unchecked-icon":{icon:"flat-unlock"},onChange:a.consoleLog},{default:l(()=>[...e[1]||(e[1]=[s(" 是否锁定 ",-1)])]),_:1},8,["modelValue","onChange"]),d("div",null,"当前选择的为："+v(n.value),1)],64)}const I=h(N,[["render",S]]),F=`<template>
  <YuumiCheckbox
    v-model="value"
    unique="设置"
    style="margin: 0 10px 10px 0"
    :checked-icon="{ icon: 'flat-lock' }"
    :unchecked-icon="{ icon: 'flat-unlock' }"
    @change="consoleLog"
  >
    是否锁定
  </YuumiCheckbox>
  <div>当前选择的为：{{ value }}</div>
</template>

<script>
export default {
  data() {
    return {
      value: null
    }
  },
  methods: {
    consoleLog(value) {
      console.log(value)
    }
  }
}
<\/script>
`,T={data(){return{value:null}},methods:{consoleLog(m){console.log(m)}}};function j(m,e,c,i,n,a){const t=p("YuumiCheckbox"),o=p("YuumiCheckboxGroup");return x(),g(C,null,[e[5]||(e[5]=d("div",null,"你最喜欢的水果是？（多选）",-1)),u(o,{modelValue:n.value,"onUpdate:modelValue":e[0]||(e[0]=r=>n.value=r),onChange:a.consoleLog},{default:l(()=>[u(t,{unique:"A",style:{margin:"0 10px 10px 0"}},{default:l(()=>[...e[1]||(e[1]=[s(" A. 香蕉 ",-1)])]),_:1}),u(t,{unique:"B",style:{margin:"0 10px 10px 0"}},{default:l(()=>[...e[2]||(e[2]=[s(" B. 苹果 ",-1)])]),_:1}),u(t,{unique:"C",style:{margin:"0 10px 10px 0"}},{default:l(()=>[...e[3]||(e[3]=[s(" C. 柚子 ",-1)])]),_:1}),u(t,{unique:"D",style:{margin:"0 10px 10px 0"}},{default:l(()=>[...e[4]||(e[4]=[s(" D. 西瓜 ",-1)])]),_:1})]),_:1},8,["modelValue","onChange"]),d("div",null,"当前选择的为："+v(n.value),1)],64)}const H=h(T,[["render",j]]),J=`<template>
  <div>你最喜欢的水果是？（多选）</div>
  <YuumiCheckboxGroup v-model="value" @change="consoleLog">
    <YuumiCheckbox unique="A" style="margin: 0 10px 10px 0"> A. 香蕉 </YuumiCheckbox>
    <YuumiCheckbox unique="B" style="margin: 0 10px 10px 0"> B. 苹果 </YuumiCheckbox>
    <YuumiCheckbox unique="C" style="margin: 0 10px 10px 0"> C. 柚子 </YuumiCheckbox>
    <YuumiCheckbox unique="D" style="margin: 0 10px 10px 0"> D. 西瓜 </YuumiCheckbox>
  </YuumiCheckboxGroup>
  <div>当前选择的为：{{ value }}</div>
</template>

<script>
export default {
  data() {
    return {
      value: null
    }
  },
  methods: {
    consoleLog(value) {
      console.log(value)
    }
  }
}
<\/script>
`,K={data(){return{value:["A"]}},methods:{consoleLog(m){console.log(m)}}};function M(m,e,c,i,n,a){const t=p("YuumiCheckbox"),o=p("YuumiCheckboxGroup");return x(),g(C,null,[e[5]||(e[5]=d("div",null,"你最喜欢的水果是？（多选）",-1)),u(o,{modelValue:n.value,"onUpdate:modelValue":e[0]||(e[0]=r=>n.value=r),disabled:"",onChange:a.consoleLog},{default:l(()=>[u(t,{unique:"A",style:{margin:"0 10px 10px 0"}},{default:l(()=>[...e[1]||(e[1]=[s(" A. 香蕉 ",-1)])]),_:1}),u(t,{unique:"B",style:{margin:"0 10px 10px 0"}},{default:l(()=>[...e[2]||(e[2]=[s(" B. 苹果 ",-1)])]),_:1}),u(t,{unique:"C",style:{margin:"0 10px 10px 0"}},{default:l(()=>[...e[3]||(e[3]=[s(" C. 柚子 ",-1)])]),_:1}),u(t,{unique:"D",style:{margin:"0 10px 10px 0"}},{default:l(()=>[...e[4]||(e[4]=[s(" D. 西瓜 ",-1)])]),_:1})]),_:1},8,["modelValue","onChange"]),d("div",null,"当前选择的为："+v(n.value),1)],64)}const O=h(K,[["render",M]]),P=`<template>
  <div>你最喜欢的水果是？（多选）</div>
  <YuumiCheckboxGroup v-model="value" disabled @change="consoleLog">
    <YuumiCheckbox unique="A" style="margin: 0 10px 10px 0"> A. 香蕉 </YuumiCheckbox>
    <YuumiCheckbox unique="B" style="margin: 0 10px 10px 0"> B. 苹果 </YuumiCheckbox>
    <YuumiCheckbox unique="C" style="margin: 0 10px 10px 0"> C. 柚子 </YuumiCheckbox>
    <YuumiCheckbox unique="D" style="margin: 0 10px 10px 0"> D. 西瓜 </YuumiCheckbox>
  </YuumiCheckboxGroup>
  <div>当前选择的为：{{ value }}</div>
</template>

<script>
export default {
  data() {
    return {
      value: ["A"]
    }
  },
  methods: {
    consoleLog(value) {
      console.log(value)
    }
  }
}
<\/script>
`,Q={data(){return{value:!1,fruits:[{key:"A",name:"香蕉"},{key:"B",name:"苹果"},{key:"C",name:"柚子"},{key:"D",name:"西瓜"}],selected:[]}},computed:{indeterminate(){return this.selected.length!==this.fruits.length&&this.selected.length>0}},methods:{onAllChanged(m){this.selected=m.checked?this.fruits.map(e=>e.key):[]},onGroupChange(){this.selected.length===this.fruits.length&&!this.value?this.value=!0:this.selected.length!==this.fruits.length&&this.value&&(this.value=!1)}}};function R(m,e,c,i,n,a){const t=p("YuumiCheckbox"),o=p("YuumiCheckboxGroup");return x(),g(C,null,[u(t,{modelValue:n.value,"onUpdate:modelValue":e[0]||(e[0]=r=>n.value=r),unique:"all",style:{margin:"0 10px 10px 0"},indeterminate:a.indeterminate,onChange:a.onAllChanged},{default:l(()=>[...e[2]||(e[2]=[s(" 全选 ",-1)])]),_:1},8,["modelValue","indeterminate","onChange"]),e[3]||(e[3]=d("div",null,"你最喜欢的水果是？（多选）",-1)),u(o,{modelValue:n.selected,"onUpdate:modelValue":e[1]||(e[1]=r=>n.selected=r),onChange:a.onGroupChange},{default:l(()=>[(x(!0),g(C,null,b(n.fruits,r=>(x(),f(t,{key:r.key,unique:r.key,style:{margin:"0 10px 10px 0"}},{default:l(()=>[s(v(r.key)+". "+v(r.name),1)]),_:2},1032,["unique"]))),128))]),_:1},8,["modelValue","onChange"]),d("div",null,"当前选择的为："+v(n.selected),1)],64)}const W=h(Q,[["render",R]]),X=`<template>
  <YuumiCheckbox
    v-model="value"
    unique="all"
    style="margin: 0 10px 10px 0"
    :indeterminate="indeterminate"
    @change="onAllChanged"
  >
    全选
  </YuumiCheckbox>

  <div>你最喜欢的水果是？（多选）</div>

  <YuumiCheckboxGroup v-model="selected" @change="onGroupChange">
    <template v-for="item in fruits" :key="item.key">
      <YuumiCheckbox :unique="item.key" style="margin: 0 10px 10px 0">
        {{ item.key }}. {{ item.name }}
      </YuumiCheckbox>
    </template>
  </YuumiCheckboxGroup>

  <div>当前选择的为：{{ selected }}</div>
</template>
<script>
export default {
  data() {
    return {
      value: false,
      fruits: [
        { key: "A", name: "香蕉" },
        { key: "B", name: "苹果" },
        { key: "C", name: "柚子" },
        { key: "D", name: "西瓜" }
      ],
      selected: []
    }
  },
  computed: {
    indeterminate() {
      return this.selected.length !== this.fruits.length && this.selected.length > 0
    }
  },
  methods: {
    onAllChanged(detail) {
      this.selected = detail.checked ? this.fruits.map(item => item.key) : []
    },

    onGroupChange() {
      if (this.selected.length === this.fruits.length && !this.value) {
        this.value = true
      } else if (this.selected.length !== this.fruits.length && this.value) {
        this.value = false
      }
    }
  }
}
<\/script>
`,Z={data(){return{value:["A"]}},methods:{consoleLog(m){console.log(m)}}};function $(m,e,c,i,n,a){const t=p("YuumiCheckbox"),o=p("YuumiCheckboxGroup");return x(),g(C,null,[e[5]||(e[5]=d("div",null,"你最喜欢的水果是？（多选）",-1)),u(o,{modelValue:n.value,"onUpdate:modelValue":e[0]||(e[0]=r=>n.value=r),block:"",onChange:a.consoleLog},{default:l(()=>[u(t,{unique:"A"},{default:l(()=>[...e[1]||(e[1]=[s(" A. 香蕉 ",-1)])]),_:1}),u(t,{unique:"B"},{default:l(()=>[...e[2]||(e[2]=[s(" B. 苹果 ",-1)])]),_:1}),u(t,{unique:"C"},{default:l(()=>[...e[3]||(e[3]=[s(" C. 柚子 ",-1)])]),_:1}),u(t,{unique:"D"},{default:l(()=>[...e[4]||(e[4]=[s(" D. 西瓜 ",-1)])]),_:1})]),_:1},8,["modelValue","onChange"]),d("div",null,"当前选择的为："+v(n.value),1)],64)}const ee=h(Z,[["render",$]]),ne=`<template>
  <div>你最喜欢的水果是？（多选）</div>
  <YuumiCheckboxGroup v-model="value" block @change="consoleLog">
    <YuumiCheckbox unique="A"> A. 香蕉 </YuumiCheckbox>
    <YuumiCheckbox unique="B"> B. 苹果 </YuumiCheckbox>
    <YuumiCheckbox unique="C"> C. 柚子 </YuumiCheckbox>
    <YuumiCheckbox unique="D"> D. 西瓜 </YuumiCheckbox>
  </YuumiCheckboxGroup>
  <div>当前选择的为：{{ value }}</div>
</template>

<script>
export default {
  data() {
    return {
      value: ["A"]
    }
  },
  methods: {
    consoleLog(value) {
      console.log(value)
    }
  }
}
<\/script>
`,ue={class:"markdown-body"},oe={},te="",ie=Y({__name:"index",setup(m,{expose:e}){return e({frontmatter:{},excerpt:void 0}),(c,i)=>{const n=p("example-preview");return x(),g("div",ue,[i[0]||(i[0]=d("h2",null,"checkbox 复选框",-1)),i[1]||(i[1]=d("h3",null,"基本用法",-1)),u(n,{code:k(G)},{default:l(()=>[u(L)]),_:1},8,["code"]),i[2]||(i[2]=y('<h3>设置大小</h3><p>可选值为：<code class="">xl</code>、 <code class="">lg</code>、 <code class="">md</code>、 <code class="">sm</code>、 <code class="">xm</code>， 默认值 <code class="">md</code>。</p>',2)),u(n,{code:k(U)},{default:l(()=>[u(D)]),_:1},8,["code"]),i[3]||(i[3]=d("h3",null,"禁用",-1)),u(n,{code:k(_)},{default:l(()=>[u(w)]),_:1},8,["code"]),i[4]||(i[4]=d("h3",null,"更改图标",-1)),u(n,{code:k(F)},{default:l(()=>[u(I)]),_:1},8,["code"]),i[5]||(i[5]=d("h2",null,"checkbox-group 复选组",-1)),i[6]||(i[6]=d("h3",null,"基本用法",-1)),u(n,{code:k(J)},{default:l(()=>[u(H)]),_:1},8,["code"]),i[7]||(i[7]=d("h3",null,"禁用",-1)),u(n,{code:k(P)},{default:l(()=>[u(O)]),_:1},8,["code"]),i[8]||(i[8]=d("h3",null,"中间状态",-1)),i[9]||(i[9]=d("p",null,[s("可以通过 "),d("code",{class:""},"indeterminateIcon"),s(" 设置中间态的icon。")],-1)),u(n,{code:k(X)},{default:l(()=>[u(W)]),_:1},8,["code"]),i[10]||(i[10]=d("h3",null,"block",-1)),u(n,{code:k(ne)},{default:l(()=>[u(ee)]),_:1},8,["code"])])}}});export{ie as default,te as excerpt,oe as frontmatter};
