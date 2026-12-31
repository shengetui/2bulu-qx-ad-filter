# 两步路 Quantumult X 规则

GitHub 仓库：<https://github.com/shengetui/2bulu-qx-ad-filter>

响应脚本已经使用 GitHub raw 地址引用，合并规则后不需要再手动下载 JS 文件。

## 使用方式

把 `2bulu-ad-filter.conf` 中的 `[rewrite_local]` 和 `[filter_local]` 内容合并到 Quantumult X 当前配置对应段。不要用它覆盖已有的完整配置文件。

在 `[mitm]` 中加入：

```ini
hostname = helper.2bulu.com
```

也可以直接引用下面的原始文件后复制对应段落：

<https://raw.githubusercontent.com/shengetui/2bulu-qx-ad-filter/main/2bulu-ad-filter.conf>

脚本原始地址：

<https://raw.githubusercontent.com/shengetui/2bulu-qx-ad-filter/main/2bulu-ad-response.js>
