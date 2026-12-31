# 两步路 Quantumult X 远程规则

仓库：<https://github.com/shengetui/2bulu-qx-ad-filter>

## 直接引用

在 Quantumult X 中进入“Rewrite”→“引用”→右上角“+”，添加：

```text
https://raw.githubusercontent.com/shengetui/2bulu-qx-ad-filter/main/2bulu-qx-rewrite.conf
```

这个远程重写文件会自动引用 GitHub 上的 JavaScript，包含开屏广告、首页内容广告、路线页上方内容、首页 section、云端“两步路商城”小程序入口，以及装备商城 WebView 的处理。

如需同时过滤广告 SDK，在 QX 的“分流”→“引用”中添加：

```text
https://raw.githubusercontent.com/shengetui/2bulu-qx-ad-filter/main/2bulu-qx-filter.list
```

## MitM

在配置文件的 `[mitm]` 中加入：

```ini
hostname = helper.2bulu.com, shop45920354.m.youzan.com
```

如果已有 `hostname =`，只追加 `helper.2bulu.com` 和 `shop45920354.m.youzan.com`，不要覆盖原来的主机名。

## 手动合并方式

完整片段仍在 [2bulu-ad-filter.conf](https://raw.githubusercontent.com/shengetui/2bulu-qx-ad-filter/main/2bulu-ad-filter.conf)。它适合复制 `[rewrite_local]` 和 `[filter_local]` 到现有配置，不建议直接当作单独的 Rewrite 订阅。
