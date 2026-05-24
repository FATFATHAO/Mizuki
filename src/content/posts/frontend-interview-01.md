---
title: 前端八股——html, css
published: 2026-05-02
description: '总结一下这段时间学习之后得到的相关的前端八股的知识，方便自己进行梳理'
image: ''
tags: ['interview']
category: 'interview'
draft: true 
lang: 'zh-CN'
author: 'FATFATHAO'
---

## html相关八股

没想到思来想去，html相关的八股内容竟不知道从何说起，说起来，HTML相关知识我使用的比较多的也只是HTML3，使用`div`开发的那一套。既然不知道从何讲起，我们就从最最基础的HTML框架代码开始吧

下面是一个经典的html框架的代码，包含了一个`html`框架所要包含的最基础的东西，我们可以简单的看看

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title></title>
    <link href="css/style.css" rel="stylesheet">
    <sciprt></sciprt>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
```

看完了上面的代码吗？我们很快的可以发现`html`框架可以由下面几个标签组成

- `html`
- `head`
- `meta`
- `title`
- `link`
- `script`
- `body`
- `div`

`html`包裹了我们的页面的主体，在html里面，又包括了`head`和`body`的部分，`head`部分，包含了机器可读的文档相关的信息，例如`meta`, `title`, `script`, `link`。

### meta

我们先来谈谈`meta`，`meta`表示网页的基础配置，使用`name`和`content`属性进行基础的定义，前者表示元数据的名称，后者是元数据的值。除此之外，还有一些常见的`meta`标签，例如

- `charset` 用来描述当前html文档里面所使用的编码类型
- `keywords`，写在`<meta name='keywords' content="关键词"></meta>`，用来描述当前页面的关键词
- `description`，页面描述，格式和`keywords`类似，content内容主要为页面描述的内容
- `refresh`，页面重定向和刷新
- `viewport`，适配移动端，可以控制视口的大小和比例，格式我们上面的框架也有提到，而关于`viewport`的content，参数又有以下几种:
  - `width` 宽度
  - `height` 高度
  - `initial-scale` 初始缩放比例
  - `maximum-scale` 最大缩放比例
  - `minimum-scale` 最小缩放比例
  - `user-scalable` 是否允许用户缩放(yes/no)
- `robot`，毕竟搜索引擎的本质也是一个爬虫，我们需要通过`robot`来控制搜索引擎的索引方式，content的参数有:
  - `all`: 文件将被检索，而且页面上的链接可以被查阅
  - `none`: 文件将不被检索，且页面上的链接不可以被查阅
  - `index`: 文件将被检索
  - `follow`: 页面上的链接可以被查阅
  - `noindex`: 文件将不被检索
  - `nofollow`: 页面上的链接不可以被查阅

### script

关于`meta`的内容就到这里了，我们来看看`script`相关的内容。`script`主要用于嵌入可执行的代码或数据，通常用来嵌入Javascript代码，不过也用用来嵌入WebGL的着色器的。`script`最需要讨论的地方，我认为是`async`和`defer`。我们知道，浏览器在解析代码的时候，会优先解析`head`里面的代码，而我们一旦在`head`里面遇到了`script`，浏览器就会**立即加载并执行相应的脚本**，所以有的博客里面会推荐，我们把相关的`script`标签放在网页的底部，这样就不会阻塞代码的运行。

不过除了把`script`，放在最底部的方法，我们还有两个关键字可以选择: `async`和`defer`。MDN的文档里面给了一个很容易解释的截图：

![async和defer](./img/async-defer.jpg])

其中蓝色的代表js脚本网络加载时间，红色代表js脚本的实际实行时间，而绿色则代表了浏览器对于html的解析

我们很轻松的可以发现，`defer`和`async`属性都是**异步的加载外部的JS脚本文件，它们都不会阻塞页面的解析**。但他们也是有区别的：

- 根据字面意思来看的话，其实特别好理解，我们先从执行顺序来进行理解
- 执行顺序: `async`顾名思义，是异步的，多个`js`脚本同步进行加载，我们并不能预测哪个脚本预先加载完，先开始执行，所以我们不能保证异步的加载顺序；而`defer`则是推迟该脚本的执行，他会优先拉取完js脚本，在html页面解析完毕之后再开始js脚本的执行，所以是按照实际的顺序进行加载运行的。
- JS脚本的执行需要等待文档所有元素解析完成之后，`load`和`DOMContentLoaded`事件之前执行

> [!NOTE]
> 关于`load`和`DOMContentLoaded`我们之后会详细的进行解释，让我们先来完成后面的内容

### link

介绍完了`script`，之后，我认为`link`是我们下一个要讨论的标签。

`link`标签里面最需要介绍的应该就是**scr和href的区别了**。

- `href`是超文本引用，它指向的是资源的位置，建立与目标文件的联系;
- `src`的目的是把资源下载到页面中

浏览器解析`href`不会阻塞对文档的处理（这就是官方建议使用`link`引入而不是使用`@import`引入的主要原因），src会阻塞对文档的处理

那么既然提到了`link`和`@import`，我们知道这两个都是用来导入样式的，**使用`link`和`@import`有什么区别呢?**

`link`标签定义文档与外部资源的关系，只能存在`head`内部

- **从属关系**。@import是*css*里面提供的语法规则，只有导入样式表的作用：`link`是`HTML提供`的标签，不仅可以加载css文件，还可以定义RSS(一种描述和同步网站内容的格式)、rel连接属性(定义了链接资源和当前文档之间的关系)、引入网站图标等。
- **加载顺序区别**。加载页面时，`link`标签引入的**CSS被同时加载**；`@import`引入的CSS将在**页面加载完毕**后被加载。
- 兼容性区别。`@import`是CSS2.1才有的语法，故只在IE5+才能识别；`link`标签作为HTMl元素，不存在兼容性问题。

`link`支持使用JS控制DOM改变样式；而`@import`不支持

### HTML5有哪些更新

- 新的选择器`document.querySelector`、`document.querySelectorAll`
- 媒体播放的`video`和`audio`标签
  - 在以前使用`flash`实现 :spoiler[flash现在已经淘汰了，也算是远古的回忆了]
- 本地存储`localStorage`和`sessionStorage`
- 浏览器通知`Notifications`
- **语义化标签，例如`header`, `nav`, `footer`, `section`, `article`等标签**
- 地理位置`Geolocation`
- 多任务处理`web worker`
  - 运行在后台的JS，独立于其他脚本，不影响性能

### 对Web Worker的理解

Web Worker使得一个Web应用程序可以在与主执行线程分离的后台线程中运行一个脚本操作。这样做的好处是可以在一个单独的线程中执行费时的处理任务。从而允许主（通常是UI）线程运行而不被阻塞
