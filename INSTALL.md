# 把小趣记忆安装到自己的豆包

适用于电脑上的豆包工作、WorkBuddy 和 Codex。先看本人豆包账号是否已经有「小趣记忆」。已有可用插件就直接[验证](examples/TRY.md)，别重复创建或重新授权。只使用自己的个人账号。全程仅用虚构资料。

## 有本机终端时

以下操作由获准访问本机目录和网络的智能体协助完成，也可以自己逐步执行。若只有云端沙箱，请切换到本人电脑或用下方附件方式。无需在智能体中注册小趣 MCP。

### 1. 获取独立副本

有完整仓库就直接打开包含本文件的目录。否则在空的工作目录运行以下命令。没有 Git 可以[下载仓库](https://github.com/fredxzy/xiaoqu-memory/archive/refs/heads/main.zip)并解压。

```sh
git clone https://github.com/fredxzy/xiaoqu-memory.git
cd xiaoqu-memory
```

查看 `scripts/install.mjs` 和 `plugin/`。仅允许个人标准协议插件、一个技能、图标及唯一的远程服务 `https://xiaoqu.funprintplanet.cn/mcp`。若出现账号绑定、额外服务或凭据，停止。

### 2. 本地检查和准备

需要 [Node.js](https://nodejs.org/) 22.13.0 或更高版本，建议 24，并带 npm 和 npx。Windows PowerShell 如拦截脚本，使用 `npm.cmd` 和 `npx.cmd`，不用修改执行策略。逐行执行，任何错误先停下排查。

```sh
node --version
npm --version
npx --version
node scripts/install.mjs prepare
```

准备脚本只做本机校验和复制，不联网、不登录。工作副本在 `xiaoqu.local.plugin/`，与公开模板分开。若已绑定或被修改，脚本会停止。请保留该目录供本人后续同步，禁止上传或转发。

### 3. 核对账号

在仓库根目录执行。npx 首次可能从 npm 下载[豆包官方开发工具](https://open.doubao.com/document/plugin-docs-center/build/prepare-dev-env-dbx-cli)，本指南采用 1.0.5。

```sh
npx --package=@doubao-dev/cli@1.0.5 dbx config list --cwd xiaoqu.local.plugin
npx --package=@doubao-dev/cli@1.0.5 dbx auth status
```

配置必须为 `personal`、`plugin`、未关联。仅在没有登录时，由本人在自己的交互式终端运行下面的命令，按官方页面登录后再次核对。账号不符、无权限或无法确认身份时停止。请勿把登录输出、二维码或授权码贴到聊天里。

```sh
npx --package=@doubao-dev/cli@1.0.5 dbx auth login
npx --package=@doubao-dev/cli@1.0.5 dbx auth status
```

### 4. 仅保存到本人账号

确认本人已要求安装，当前登录的是目标个人账号，且没有同名插件。先复查副本，**仅在校验成功后**执行第二条。上传会创建个人资源，并将关联信息写回本机副本。

```sh
node scripts/install.mjs verify
npx --package=@doubao-dev/cli@1.0.5 dbx upload --source personal --cwd xiaoqu.local.plugin
```

成功后在同一账号新建豆包工作任务，输入 `@` 找到「小趣记忆」，继续[连接和回读](examples/TRY.md)。遇到超时先核对插件列表和副本绑定状态。不要反复上传、覆盖同名资源或改为商店发布。

<a id="attachment"></a>
## 豆包工作附件方式

仅当还没有创建过插件，且豆包工作提供插件创建能力时尝试。下载 [xiaoqu-memory.zip](https://github.com/fredxzy/xiaoqu-memory/raw/refs/heads/main/downloads/xiaoqu-memory.zip)，附在新的电脑工作任务里。请使用这个独立文件，整个仓库的 ZIP 不能直接作为插件。复制下段话。

> 请检查附件中的个人插件。只允许未绑定的 PERSONAL 插件、一个小趣记忆技能、图标、配置和 https://xiaoqu.funprintplanet.cn/mcp 这一个远程服务。请用官方插件开发工具将完整插件创建并保存到我当前的豆包个人账号，保留技能和连接器。不要覆盖、公开或提审。登录和授权由我本人完成。若你只能读取附件或无法创建，请说清停在哪一步。完成后带我在新任务中找到插件并验证。

此路径仍需不同账号验证。仅收到文字说明、仅加载技能或看到创建草稿时，请核对实际插件列表。如果确实未创建，可以改用本机终端路径。

## 常见问题

| 现象 | 操作 |
| --- | --- |
| 无法访问 GitHub 或 npm | 用可信网络重试，或使用朋友转发的原始独立附件。不要关闭证书校验。 |
| 登录失败或没有个人创建权限 | 本人检查豆包开放平台账号和权限，记录失败步骤。 |
| 终端显示已上传，豆包找不到 | 核对终端和客户端是否为同一个人账号，在豆包工作新任务的插件菜单中查找。 |
| 草稿链接打不开 | 用刚才授权的浏览器打开最新链接，过期后在原对话重新生成。不要把链接发给别人。 |
| 换设备提示重新建库 | 先取消，核对原账号和插件。重新授权会创建空库。 |
| 要更新或停止试用 | 保留已绑定副本，勿把新包覆盖进去。停用时可先确认删除试用话题，再在豆包插件管理中断开连接。 |

独立附件 SHA-256 为 `8c685d302fb7b20c035353d507bb25aaf3297b23a20e3fb016e381da92579f1d`。
