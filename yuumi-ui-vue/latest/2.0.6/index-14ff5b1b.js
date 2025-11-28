import{_ as u,r as s,o as i,c as r,b as o,d as n,F as c,e as d,w as _,u as x}from"./index-254a89c3.js";const v={data(){return{page1:{page:1,pageTotal:2,total:20},page2:{page:"3",pageTotal:"20",total:200},page3:{page:"18",pageTotal:"145",total:"2885"}}},methods:{consoleLog(p){console.log(p)}}},f={style:{"margin-bottom":"20px"}},T={style:{"margin-bottom":"20px"}},h={style:{"margin-bottom":"20px"}};function b(p,a,m,g,e,B){const l=s("YuumiPagination");return i(),r(c,null,[o("div",f,[n(l,{page:e.page1.page,"page-total":e.page1.pageTotal,total:e.page1.total,align:"left",onChange:a[0]||(a[0]=t=>e.page1.page=t)},null,8,["page","page-total","total"])]),o("div",T,[n(l,{page:e.page2.page,"page-total":e.page2.pageTotal,total:e.page2.total,align:"right",onChange:a[1]||(a[1]=t=>e.page2.page=t)},null,8,["page","page-total","total"])]),o("div",h,[n(l,{page:e.page3.page,"page-total":e.page3.pageTotal,total:e.page3.total,onChange:a[2]||(a[2]=t=>e.page3.page=t)},null,8,["page","page-total","total"])])],64)}const y=u(v,[["render",b]]),C=`<template>
  <div style="margin-bottom: 20px">
    <YuumiPagination
      :page="page1.page"
      :page-total="page1.pageTotal"
      :total="page1.total"
      align="left"
      @change="page => (page1.page = page)"
    />
  </div>
  <div style="margin-bottom: 20px">
    <YuumiPagination
      :page="page2.page"
      :page-total="page2.pageTotal"
      :total="page2.total"
      align="right"
      @change="page => (page2.page = page)"
    />
  </div>

  <div style="margin-bottom: 20px">
    <YuumiPagination
      :page="page3.page"
      :page-total="page3.pageTotal"
      :total="page3.total"
      @change="page => (page3.page = page)"
    />
  </div>
</template>

<script>
export default {
  data() {
    return {
      page1: {
        page: 1,
        pageTotal: 2,
        total: 20
      },
      page2: {
        page: "3",
        pageTotal: "20",
        total: 200
      },
      page3: {
        page: "18",
        pageTotal: "145",
        total: "2885"
      }
    }
  },
  methods: {
    consoleLog(value) {
      console.log(value)
    }
  }
}
<\/script>
`,w={class:"markdown-body"},Y={},k="",E=d({__name:"index",setup(p,{expose:a}){return a({frontmatter:{},excerpt:void 0}),(m,g)=>{const e=s("example-preview");return i(),r("div",w,[g[0]||(g[0]=o("h3",null,"基本用法",-1)),n(e,{code:x(C)},{default:_(()=>[n(y)]),_:1},8,["code"])])}}});export{E as default,k as excerpt,Y as frontmatter};
