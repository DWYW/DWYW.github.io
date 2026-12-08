import{e as a,o as p,c as t,g as o}from"./index-7efb2957.js";const e={class:"markdown-body"},i={},k="",r=a({__name:"install",setup(c,{expose:n}){return n({frontmatter:{},excerpt:void 0}),(u,s)=>(p(),t("div",e,[...s[0]||(s[0]=[o(`<h3>快速开始</h3><pre class="language-bash"><code class="language-bash"><span class="token function">npm</span> <span class="token function">install</span> yuumi-ui-vue@latest
</code></pre><h3>全局使用</h3><pre class="language-js"><code class="language-js"><span class="token comment">// main.js</span>
<span class="token keyword">import</span> <span class="token string">&quot;yuumi-ui-vue/packages/styles/index.scss&quot;</span>
<span class="token keyword">import</span> YuumiUIVue <span class="token keyword">from</span> <span class="token string">&quot;yuumi-ui-vue&quot;</span>

<span class="token keyword">const</span> app <span class="token operator">=</span> <span class="token function">createApp</span><span class="token punctuation">(</span>App<span class="token punctuation">)</span>
app<span class="token punctuation">.</span><span class="token function">use</span><span class="token punctuation">(</span>YuumiUIVue<span class="token punctuation">)</span>
</code></pre><h3>按需引入</h3><pre class="language-js"><code class="language-js"><span class="token comment">// main.js</span>
<span class="token keyword">import</span> <span class="token string">&quot;yuumi-ui-vue/packages/styles/index.scss&quot;</span>
<span class="token keyword">import</span> <span class="token punctuation">{</span>YuumiInput<span class="token punctuation">[</span><span class="token punctuation">,</span> <span class="token operator">...</span><span class="token punctuation">]</span><span class="token punctuation">}</span> <span class="token keyword">from</span> <span class="token string">&#39;yuumi-ui-vue&#39;</span>

<span class="token keyword">const</span> app <span class="token operator">=</span> <span class="token function">createApp</span><span class="token punctuation">(</span>App<span class="token punctuation">)</span>
app<span class="token punctuation">.</span><span class="token function">use</span><span class="token punctuation">(</span>YuumiInput<span class="token punctuation">)</span>

</code></pre>`,6)])]))}});export{r as default,k as excerpt,i as frontmatter};
