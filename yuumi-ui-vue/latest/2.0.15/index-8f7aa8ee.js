import{_ as h,r as s,o as b,c as x,d as t,w as r,f as c,F as f,h as v,b as d,t as N,i as _,e as g,u as p}from"./index-7efb2957.js";const E={data(){return{data:[{label:"一年级",value:1,expand:!0,children:[{label:"1班",value:101,checked:!0},{label:"2班",value:102,disabled:!0,checked:!0,children:[{label:"实验班",value:10201},{label:"普通班",value:10202}]},{label:"3班",value:103}]},{label:"二年级",value:2,expand:!0,children:[{label:"1班",value:201},{label:"2班",value:202}]},{label:"三年级",value:3,expand:!0,children:[{label:"1班",value:301},{label:"2班",value:302},{label:"3班",value:303}]}]}},methods:{onChecked(e){console.log("onChecked",e)},onNodeExpand(e){console.log("onNodeExpand",e)},onNodeClick(e){console.log("onNodeClick",e)},change(){this.data=[{label:"一年级",value:1,expand:!0,children:[{label:"1班",value:101,checked:!0}]},{label:"三年级",value:3,expand:!1,children:[{label:"1班",value:301}]}]},getTreeData(){console.log("tree data",this.$refs.tree.getTreeData())},getCheckedNodes(){console.log("slected nodes",this.$refs.tree.getCheckedNodes())}}};function Y(e,a,i,n,l,o){const u=s("YuumiTree"),m=s("YuumiButton");return b(),x(f,null,[t(u,{ref:"tree",data:l.data,onChecked:o.onChecked,onNodeExpand:o.onNodeExpand,onNodeClick:o.onNodeClick},null,8,["data","onChecked","onNodeExpand","onNodeClick"]),t(m,{style:{"margin-right":"10px"},onClick:o.change},{default:r(()=>[...a[0]||(a[0]=[c(" 切换数据 ",-1)])]),_:1},8,["onClick"]),t(m,{style:{"margin-right":"10px"},onClick:o.getTreeData},{default:r(()=>[...a[1]||(a[1]=[c(" 获取数型数据 ",-1)])]),_:1},8,["onClick"]),t(m,{style:{"margin-right":"10px"},onClick:o.getCheckedNodes},{default:r(()=>[...a[2]||(a[2]=[c(" 获取选中的节点 ",-1)])]),_:1},8,["onClick"])],64)}const T=h(E,[["render",Y]]),$=`<template>
  <YuumiTree
    ref="tree"
    :data="data"
    @checked="onChecked"
    @node-expand="onNodeExpand"
    @node-click="onNodeClick"
  />
  <YuumiButton style="margin-right: 10px" @click="change"> 切换数据 </YuumiButton>
  <YuumiButton style="margin-right: 10px" @click="getTreeData"> 获取数型数据 </YuumiButton>
  <YuumiButton style="margin-right: 10px" @click="getCheckedNodes"> 获取选中的节点 </YuumiButton>
</template>
<script>
export default {
  data() {
    return {
      data: [
        {
          label: "一年级",
          value: 1,
          expand: true,
          children: [
            { label: "1班", value: 101, checked: true },
            {
              label: "2班",
              value: 102,
              disabled: true,
              checked: true,
              children: [
                { label: "实验班", value: 10201 },
                { label: "普通班", value: 10202 }
              ]
            },
            { label: "3班", value: 103 }
          ]
        },
        {
          label: "二年级",
          value: 2,
          expand: true,
          children: [
            { label: "1班", value: 201 },
            { label: "2班", value: 202 }
          ]
        },
        {
          label: "三年级",
          value: 3,
          expand: true,
          children: [
            { label: "1班", value: 301 },
            { label: "2班", value: 302 },
            { label: "3班", value: 303 }
          ]
        }
      ]
    }
  },
  methods: {
    onChecked(detail) {
      console.log("onChecked", detail)
    },
    onNodeExpand(detail) {
      console.log("onNodeExpand", detail)
    },
    onNodeClick(detail) {
      console.log("onNodeClick", detail)
    },
    change() {
      this.data = [
        {
          label: "一年级",
          value: 1,
          expand: true,
          children: [{ label: "1班", value: 101, checked: true }]
        },
        { label: "三年级", value: 3, expand: false, children: [{ label: "1班", value: 301 }] }
      ]
    },
    getTreeData() {
      console.log("tree data", this.$refs.tree.getTreeData())
    },
    getCheckedNodes() {
      console.log("slected nodes", this.$refs.tree.getCheckedNodes())
    }
  }
}
<\/script>
`,B={data(){return{data:[{label:"一年级",value:1,children:[{label:"1班",value:101},{label:"2班",value:102,children:[{label:"实验班",value:10201},{label:"普通班",value:10202}]},{label:"3班",value:103}]},{label:"二年级",value:2,children:[{label:"1班",value:201},{label:"2班",value:202}]},{label:"三年级",value:3,children:[{label:"1班",value:301},{label:"2班",value:302},{label:"3班",value:303}]}]}},methods:{onChecked(e){console.log("onChecked",e)},onNodeExpand(e){console.log("onNodeExpand",e)},onNodeClick(e){console.log("onNodeClick",e)}}};function y(e,a,i,n,l,o){const u=s("YuumiTree");return b(),v(u,{inline:"",data:l.data,onChecked:o.onChecked,onNodeExpand:o.onNodeExpand,onNodeClick:o.onNodeClick},null,8,["data","onChecked","onNodeExpand","onNodeClick"])}const D=h(B,[["render",y]]),I=`<template>
  <YuumiTree
    inline
    :data="data"
    @checked="onChecked"
    @node-expand="onNodeExpand"
    @node-click="onNodeClick"
  />
</template>
<script>
export default {
  data() {
    return {
      data: [
        {
          label: "一年级",
          value: 1,
          children: [
            { label: "1班", value: 101 },
            {
              label: "2班",
              value: 102,
              children: [
                { label: "实验班", value: 10201 },
                { label: "普通班", value: 10202 }
              ]
            },
            { label: "3班", value: 103 }
          ]
        },
        {
          label: "二年级",
          value: 2,
          children: [
            { label: "1班", value: 201 },
            { label: "2班", value: 202 }
          ]
        },
        {
          label: "三年级",
          value: 3,
          children: [
            { label: "1班", value: 301 },
            { label: "2班", value: 302 },
            { label: "3班", value: 303 }
          ]
        }
      ]
    }
  },
  methods: {
    onChecked(detail) {
      console.log("onChecked", detail)
    },
    onNodeExpand(detail) {
      console.log("onNodeExpand", detail)
    },
    onNodeClick(detail) {
      console.log("onNodeClick", detail)
    }
  }
}
<\/script>
`,w={data(){return{data:[]}},mounted(){this.data=this.createChildren("")},methods:{createChildren(e){const a=Math.floor(5*Math.random()),i=[];for(let n=0;n<=a;n++){const l=e?`${e}-${n}`:`${n}`;i.push({label:l,value:l})}return i},loadData(e){return new Promise(a=>{setTimeout(()=>{Math.random()>.5?a(this.createChildren(e.label)):a(null)},400)})},onChecked(e){console.log("onChecked",e)},onNodeExpand(e){console.log("onNodeExpand",e)},onNodeClick(e){console.log("onNodeClick",e)}}};function M(e,a,i,n,l,o){const u=s("YuumiTree");return b(),v(u,{data:l.data,"load-data":o.loadData,onChecked:o.onChecked,onNodeExpand:o.onNodeExpand,onNodeClick:o.onNodeClick},null,8,["data","load-data","onChecked","onNodeExpand","onNodeClick"])}const P=h(w,[["render",M]]),V=`<template>
  <YuumiTree
    :data="data"
    :load-data="loadData"
    @checked="onChecked"
    @node-expand="onNodeExpand"
    @node-click="onNodeClick"
  />
</template>
<script>
export default {
  data() {
    return {
      data: []
    }
  },
  mounted() {
    this.data = this.createChildren("")
  },
  methods: {
    createChildren(labelPrefix) {
      const max = Math.floor(5 * Math.random())
      const children = []

      for (let i = 0; i <= max; i++) {
        const _value = labelPrefix ? \`\${labelPrefix}-\${i}\` : \`\${i}\`
        children.push({
          label: _value,
          value: _value
        })
      }

      return children
    },
    loadData(parentNode) {
      return new Promise(resolve => {
        setTimeout(() => {
          Math.random() > 0.5 ? resolve(this.createChildren(parentNode.label)) : resolve(null)
        }, 400)
      })
    },
    onChecked(detail) {
      console.log("onChecked", detail)
    },
    onNodeExpand(detail) {
      console.log("onNodeExpand", detail)
    },
    onNodeClick(detail) {
      console.log("onNodeClick", detail)
    }
  }
}
<\/script>
`,A={data(){return{data:[{label:"一年级",value:1,children:[{label:"1班",value:101,checked:!0},{label:"2班",value:102,disabled:!0,children:[{label:"实验班",value:10201},{label:"普通班",value:10202}]},{label:"3班",value:103}]},{label:"二年级",value:2,children:[{label:"1班",value:201},{label:"2班",value:202}]},{label:"三年级",value:3,expand:!0,children:[{label:"1班",value:301},{label:"2班",value:302},{label:"3班",value:303}]}]}}};function F(e,a,i,n,l,o){const u=s("YuumiTree");return b(),v(u,{data:l.data,checkable:!1},null,8,["data"])}const L=h(A,[["render",F]]),S=`<template>
  <YuumiTree :data="data" :checkable="false" />
</template>
<script>
export default {
  data() {
    return {
      data: [
        {
          label: "一年级",
          value: 1,
          children: [
            { label: "1班", value: 101, checked: true },
            {
              label: "2班",
              value: 102,
              disabled: true,
              children: [
                { label: "实验班", value: 10201 },
                { label: "普通班", value: 10202 }
              ]
            },
            { label: "3班", value: 103 }
          ]
        },
        {
          label: "二年级",
          value: 2,
          children: [
            { label: "1班", value: 201 },
            { label: "2班", value: 202 }
          ]
        },
        {
          label: "三年级",
          value: 3,
          expand: true,
          children: [
            { label: "1班", value: 301 },
            { label: "2班", value: 302 },
            { label: "3班", value: 303 }
          ]
        }
      ]
    }
  }
}
<\/script>
`,j={data(){return{data:[{label:"一年级",value:1,children:[{label:"1班",value:101,checked:!0},{label:"2班",value:102,disabled:!0,children:[{label:"实验班",value:10201},{label:"普通班",value:10202}]},{label:"3班",value:103}]},{label:"二年级",value:2,children:[{label:"1班",value:201},{label:"2班",value:202}]},{label:"三年级",value:3,expand:!0,children:[{label:"1班",value:301},{label:"2班",value:302},{label:"3班",value:303}]}]}}};function q(e,a,i,n,l,o){const u=s("YuumiTree");return b(),v(u,{data:l.data,"expand-icon-visible":!1},null,8,["data"])}const z=h(j,[["render",q]]),G=`<template>
  <YuumiTree :data="data" :expand-icon-visible="false" />
</template>
<script>
export default {
  data() {
    return {
      data: [
        {
          label: "一年级",
          value: 1,
          children: [
            { label: "1班", value: 101, checked: true },
            {
              label: "2班",
              value: 102,
              disabled: true,
              children: [
                { label: "实验班", value: 10201 },
                { label: "普通班", value: 10202 }
              ]
            },
            { label: "3班", value: 103 }
          ]
        },
        {
          label: "二年级",
          value: 2,
          children: [
            { label: "1班", value: 201 },
            { label: "2班", value: 202 }
          ]
        },
        {
          label: "三年级",
          value: 3,
          expand: true,
          children: [
            { label: "1班", value: 301 },
            { label: "2班", value: 302 },
            { label: "3班", value: 303 }
          ]
        }
      ]
    }
  }
}
<\/script>
`,H={data(){return{data:[{icon:"line-calendar",label:"2021-12-11",value:"2021-12-11",children:[{icon:"line-clock",label:"06:00",value:"2021-12-11 06:00:00"},{icon:"line-clock",label:"08:00",value:"2021-12-11 08:00:00"},{icon:"line-clock",label:"10:00",value:"2021-12-11 10:00:00"}]},{icon:"line-calendar",label:"2021-12-12",value:"2021-12-12",children:[{icon:"line-clock",label:"06:00",value:"2021-12-12 06:00:00"},{icon:"line-clock",label:"08:00",value:"2021-12-12 08:00:00"},{icon:"line-clock",label:"10:00",value:"2021-12-12 10:00:00"}]}]}}};function J(e,a,i,n,l,o){const u=s("YuumiIcon"),m=s("YuumiTree");return b(),v(m,{data:l.data},{default:r(({node:k,isLeaf:C})=>[t(u,{icon:k.icon},null,8,["icon"]),d("span",null,N(k.label),1),C?_("",!0):(b(),v(u,{key:0,icon:"line-arrow-right"}))]),_:1},8,["data"])}const K=h(H,[["render",J]]),O=`<template>
  <YuumiTree :data="data">
    <template #default="{ node, isLeaf }">
      <YuumiIcon :icon="node.icon" />
      <span>{{ node.label }}</span>
      <YuumiIcon v-if="!isLeaf" icon="line-arrow-right"></YuumiIcon>
    </template>
  </YuumiTree>
</template>
<script>
export default {
  data() {
    return {
      data: [
        {
          icon: "line-calendar",
          label: "2021-12-11",
          value: "2021-12-11",
          children: [
            { icon: "line-clock", label: "06:00", value: "2021-12-11 06:00:00" },
            { icon: "line-clock", label: "08:00", value: "2021-12-11 08:00:00" },
            { icon: "line-clock", label: "10:00", value: "2021-12-11 10:00:00" }
          ]
        },
        {
          icon: "line-calendar",
          label: "2021-12-12",
          value: "2021-12-12",
          children: [
            { icon: "line-clock", label: "06:00", value: "2021-12-12 06:00:00" },
            { icon: "line-clock", label: "08:00", value: "2021-12-12 08:00:00" },
            { icon: "line-clock", label: "10:00", value: "2021-12-12 10:00:00" }
          ]
        }
      ]
    }
  }
}
<\/script>
`,Q={class:"markdown-body"},U={},W="",X=g({__name:"index",setup(e,{expose:a}){return a({frontmatter:{},excerpt:void 0}),(i,n)=>{const l=s("example-preview");return b(),x("div",Q,[n[0]||(n[0]=d("h3",null,"基本用法",-1)),t(l,{code:p($)},{default:r(()=>[t(T)]),_:1},8,["code"]),n[1]||(n[1]=d("h3",null,"inline",-1)),t(l,{code:p(I)},{default:r(()=>[t(D)]),_:1},8,["code"]),n[2]||(n[2]=d("h3",null,"异步加载",-1)),n[3]||(n[3]=d("p",null,[c("设置 "),d("code",{class:""},"load-data"),c(" 返回 "),d("code",{class:""},"Promise<node[]>"),c("。")],-1)),t(l,{code:p(V)},{default:r(()=>[t(P)]),_:1},8,["code"]),n[4]||(n[4]=d("h3",null,"不显示checkbox",-1)),n[5]||(n[5]=d("p",null,[c("将 "),d("code",{class:""},"checkable"),c(" 设置为 "),d("code",{class:""},"false"),c(", 默认为 "),d("code",{class:""},"true"),c(" 。")],-1)),t(l,{code:p(S)},{default:r(()=>[t(L)]),_:1},8,["code"]),n[6]||(n[6]=d("h3",null,"不显示expandIcon",-1)),n[7]||(n[7]=d("p",null,[c("将 "),d("code",{class:""},"expandIconVisible"),c(" 设置为 "),d("code",{class:""},"false"),c(", 默认为 "),d("code",{class:""},"true"),c(" 。")],-1)),t(l,{code:p(G)},{default:r(()=>[t(z)]),_:1},8,["code"]),n[8]||(n[8]=d("h3",null,"自定义TreeNode",-1)),t(l,{code:p(O)},{default:r(()=>[t(K)]),_:1},8,["code"])])}}});export{X as default,W as excerpt,U as frontmatter};
